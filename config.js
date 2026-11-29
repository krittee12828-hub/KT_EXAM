/* ตั้งค่าการเชื่อมต่อ EX-Elevate กับ Google Sheet
   วางไฟล์นี้ไว้หน้าแรกของ repository (ระดับเดียวกับ index.html)

   วิธีใช้: วาง URL ของ Apps Script (ลงท้ายด้วย /exec) ระหว่างเครื่องหมาย ' ' ในบรรทัด apiUrl
   ห้ามใส่รหัสครู (TEACHER_KEY) ในไฟล์นี้ */
window.EXAM_CONFIG = {
  apiUrl: '',
  refreshSeconds: 20
};
