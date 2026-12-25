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
const RAW = window.NPW_FIREBASE;
// รองรับหลายรูปแบบ: ค่าตรง ๆ, ซ้อนใน firebaseConfig, หรือวางโค้ด const firebaseConfig = {...}
let cfg = RAW && RAW.firebaseConfig ? RAW.firebaseConfig : (RAW || {});
try { if (!cfg.apiKey && typeof firebaseConfig !== "undefined") cfg = firebaseConfig; } catch (e) {}
const CFG_BROKEN = RAW === undefined && !cfg.apiKey;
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
} else if (CFG_BROKEN) {
  setPill("ไฟล์ js/firebase-config.js ผิดรูปแบบ · ทำงานแบบออฟไลน์", "#b91c1c");
  console.error("[NPW sync] โหลด js/firebase-config.js ไม่สำเร็จ (อาจพิมพ์ผิด) ดู error ด้านบน");
} else if (!cfg.apiKey || !cfg.databaseURL) {
  setPill("ออฟไลน์ · เก็บในเครื่องนี้", "#9ca3af");
} else {
  start().catch(err => {
    console.error("[NPW sync]", err);
    setPill(why(err, "เชื่อมฐานข้อมูลไม่ได้") + " · เก็บในเครื่อง", "#b45309");
  });
}

function why(err, d) {
  const m = String(err && (err.code || err.message) || "");
  if (/permission/i.test(m)) return "ฐานข้อมูลไม่อนุญาต (ตรวจ Rules)";
  if (/timeout/i.test(m)) return "ติดต่อฐานข้อมูลไม่ได้ (ตรวจ databaseURL/อินเทอร์เน็ต)";
  return d;
}
const PKEY = "npw-pending";
const pend = new Set((() => { try { return JSON.parse(localStorage.getItem(PKEY) || "[]"); } catch (e) { return []; } })());
const savePend = () => { try { localStorage.setItem(PKEY, JSON.stringify([...pend])); } catch (e) {} };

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
  const snap = await Promise.race([get(stRef), new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 15000))]);
  if (snap.exists()) {
    const remote = snap.val();
    const me = N.S.me;
    const next = {};
    for (const k in remote) {
      try { next[k] = JSON.parse(remote[k]); last[k] = remote[k]; } catch (e) {}
    }
    // หมวดที่เครื่องนี้แก้ไว้แต่ยังส่งไม่สำเร็จ → ใช้ของเครื่องนี้แล้วส่งขึ้นใหม่
    for (const k of pend) if (k in N.S) next[k] = N.S[k];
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

  /* ---------- ส่งเฉพาะหมวดที่เปลี่ยน (ส่งไม่สำเร็จจะลองใหม่) ---------- */
  let pushT = null, busyPush = false;
  const push = () => {
    clearTimeout(pushT);
    pushT = setTimeout(() => {
      if (busyPush) { push(); return; }
      const ch = {}, seen = new Set();
      for (const k of keysOf()) {
        const e = enc(k), v = JSON.stringify(N.S[k]);
        seen.add(e);
        if (v !== undefined && v !== last[e]) { ch[e] = v; pend.add(e); }
      }
      for (const e in last) if (!seen.has(e)) { ch[e] = null; pend.add(e); }
      if (!Object.keys(ch).length) { if (pend.size) { pend.clear(); savePend(); } return; }
      savePend(); busyPush = true;
      setPill("กำลังบันทึก…", "#f59e0b");
      Promise.race([update(stRef, ch), new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 20000))])
        .then(() => {
          for (const e in ch) { if (ch[e] === null) delete last[e]; else last[e] = ch[e]; pend.delete(e); }
          savePend(); busyPush = false;
          setPill("ออนไลน์ · บันทึกแล้ว", "#16a34a");
        })
        .catch(err => {
          busyPush = false; console.error("[NPW sync]", err);
          setPill(why(err, "บันทึกขึ้นฐานข้อมูลไม่ได้") + " · จะลองใหม่", "#b91c1c");
          setTimeout(push, 5000);
        });
    }, 250);
  };
  N.onSave = push;

  /* ---------- รับการเปลี่ยนแปลงจากเครื่องอื่น ---------- */
  const apply = s => {
    const k = s.key, v = s.val();
    if (LOCAL_ONLY.has(k) || v === last[k] || pend.has(k)) return;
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
