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
window.NPW_FIREBASE = {firebaseConfig = {
  apiKey: "AIzaSyDTRl1VUCP1o0E6TBs612UiZ1xphPwmbrY",
  authDomain: "dbpr-boot-01.firebaseapp.com",
  databaseURL: "https://dbpr-boot-01-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "dbpr-boot-01",
  storageBucket: "dbpr-boot-01.appspot.com",
  messagingSenderId: "833873114541",
  appId: "1:833873114541:web:9fe683a39b162787c41d24",
  measurementId: "G-RJ77WPSJ88"
};

/* ชื่อชุดข้อมูลในฐานข้อมูล เปลี่ยนได้ถ้าอยากแยกชุดทดสอบ เช่น "npw-test" */
window.NPW_DB_ROOT = "npw";
