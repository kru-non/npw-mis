/*
 * ตั้งค่าเชื่อม Firebase Realtime Database
 * ---------------------------------------------------------------
 * 1) Firebase Console → Project settings → General → Your apps → Web app
 *    คัดลอกค่า firebaseConfig มาวางแทนด้านล่าง
 * 2) ต้องมี databaseURL ด้วย (ได้จากหน้า Realtime Database)
 *    เช่น https://ชื่อโปรเจกต์-default-rtdb.asia-southeast1.firebasedatabase.app
 *
 * ถ้าเว้นว่าง (apiKey เป็น "") ระบบจะทำงานแบบออฟไลน์ เก็บข้อมูลในเครื่องเท่านั้น
 */
window.NPW_FIREBASE = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

/* ชื่อชุดข้อมูลในฐานข้อมูล เปลี่ยนได้ถ้าอยากแยกชุดทดสอบ เช่น "npw-test" */
window.NPW_DB_ROOT = "npw";
