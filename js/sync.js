/*
 * ซิงก์ข้อมูลระบบกับ Firebase Realtime Database
 * - ข้อมูลทั้งระบบเก็บแยกเป็นหมวด (users, docs, leaves, tt, cal ...) ที่ <root>/state/<หมวด>
 * - เปลี่ยนหมวดไหน ส่งเฉพาะหมวดนั้น เครื่องอื่นได้รับทันที
 * - ผู้ที่เข้าระบบอยู่ (me) เป็นของแต่ละเครื่อง ไม่ส่งขึ้นฐานข้อมูล
 */
import { initializeApp } from "./vendor/firebase/firebase-app.js";
import { getDatabase, ref, get, update, onChildAdded, onChildChanged, onChildRemoved }
  from "./vendor/firebase/firebase-database.js";

const LOCAL_ONLY = new Set(["me"]);
const cfg = window.NPW_FIREBASE || {};
const ROOT = (window.NPW_DB_ROOT || "npw").replace(/[.#$\[\]]/g, "_");
const N = window.NPW;

/* ---------- ป้ายสถานะมุมล่างขวา ---------- */
const pill = document.createElement("div");
pill.id = "npw-sync";
pill.setAttribute("role", "status");
pill.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:9999;font:600 12px Sarabun,sans-serif;" +
  "padding:5px 10px;border-radius:999px;background:#fff;border:1px solid #ddd;box-shadow:0 2px 8px rgba(0,0,0,.08);" +
  "display:flex;align-items:center;gap:6px;color:#444;pointer-events:none";
document.body.appendChild(pill);
const setPill = (txt, col) => { pill.innerHTML = `<i style="width:8px;height:8px;border-radius:50%;background:${col}"></i>${txt}`; };

if (!N) {
  setPill("ระบบโหลดไม่ครบ", "#b91c1c");
} else if (!cfg.apiKey || !cfg.databaseURL) {
  setPill("ออฟไลน์ · เก็บในเครื่องนี้", "#9ca3af");
} else {
  start().catch(err => {
    console.error("[NPW sync]", err);
    setPill("เชื่อมฐานข้อมูลไม่ได้ · เก็บในเครื่อง", "#b45309");
  });
}

async function start() {
  setPill("กำลังเชื่อมฐานข้อมูล…", "#f59e0b");
  const app = initializeApp(cfg);
  const db = getDatabase(app);
  const stRef = ref(db, ROOT + "/state");
  const last = {};                       // หมวด → JSON ล่าสุดที่ตรงกับฐานข้อมูล
  const enc = k => k.replace(/[.#$\[\]\/]/g, "_");
  const keysOf = () => Object.keys(N.S).filter(k => !LOCAL_ONLY.has(k));

  /* ---------- วาดหน้าจอใหม่เมื่อไม่ได้กำลังพิมพ์/เปิดหน้าต่าง ---------- */
  let pending = false, timer = null;
  const busy = () => {
    const a = document.activeElement;
    const ov = document.getElementById("ov");
    return (ov && ov.classList.contains("on")) ||
      (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox" && a.type !== "radio");
  };
  const redraw = () => {
    pending = true;
    if (timer) return;
    const tick = () => {
      if (busy()) { timer = setTimeout(tick, 1200); return; }
      timer = null; pending = false;
      const y = scrollY;
      try { N.render(); } catch (e) { console.error(e); }
      scrollTo(0, y);
    };
    timer = setTimeout(tick, 150);
  };
  const keepLocal = () => { try { localStorage.setItem(N.KEY, JSON.stringify(N.S)); } catch (e) {} };

  /* ---------- โหลดครั้งแรก ---------- */
  const snap = await get(stRef);
  if (snap.exists()) {
    const remote = snap.val();
    const me = N.S.me;
    const next = {};
    for (const k in remote) {
      try { next[k] = JSON.parse(remote[k]); last[k] = remote[k]; } catch (e) {}
    }
    next.me = me && Array.isArray(next.users) && next.users.some(u => u.id === me) ? me : null;
    N.S = next;
    keepLocal();
    try { N.render(); } catch (e) { console.error(e); }
  } else {
    // ฐานข้อมูลยังว่าง → เครื่องนี้เป็นต้นฉบับ ส่งข้อมูลทั้งหมดขึ้นไป
    const all = {};
    for (const k of keysOf()) { const v = JSON.stringify(N.S[k]); if (v !== undefined) { all[enc(k)] = v; last[enc(k)] = v; } }
    await update(stRef, all);
  }

  /* ---------- ส่งเฉพาะหมวดที่เปลี่ยน ---------- */
  let pushT = null;
  const push = () => {
    clearTimeout(pushT);
    pushT = setTimeout(() => {
      const ch = {}, seen = new Set();
      for (const k of keysOf()) {
        const e = enc(k), v = JSON.stringify(N.S[k]);
        seen.add(e);
        if (v !== undefined && v !== last[e]) { ch[e] = v; last[e] = v; }
      }
      for (const e in last) if (!seen.has(e)) { ch[e] = null; delete last[e]; }
      if (!Object.keys(ch).length) return;
      setPill("กำลังบันทึก…", "#f59e0b");
      update(stRef, ch)
        .then(() => setPill("ออนไลน์ · บันทึกแล้ว", "#16a34a"))
        .catch(err => { console.error("[NPW sync]", err); setPill("บันทึกขึ้นฐานข้อมูลไม่ได้", "#b91c1c"); N.toast && N.toast("บันทึกขึ้นฐานข้อมูลไม่สำเร็จ ข้อมูลยังอยู่ในเครื่องนี้"); });
    }, 250);
  };
  N.onSave = push;

  /* ---------- รับการเปลี่ยนแปลงจากเครื่องอื่น ---------- */
  const apply = s => {
    const k = s.key, v = s.val();
    if (LOCAL_ONLY.has(k) || v === last[k]) return;
    try { N.S[k] = JSON.parse(v); last[k] = v; } catch (e) { return; }
    keepLocal(); redraw();
  };
  onChildAdded(stRef, apply);
  onChildChanged(stRef, apply);
  onChildRemoved(stRef, s => {
    const k = s.key; if (LOCAL_ONLY.has(k) || !(k in last)) return;
    delete last[k]; delete N.S[k]; keepLocal(); redraw();
  });

  // ข้อมูลที่บันทึกระหว่างรอเชื่อมต่อ
  push();
  setPill("ออนไลน์ · ข้อมูลตรงกันทุกเครื่อง", "#16a34a");
}
