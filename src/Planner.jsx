import { useEffect, useState } from "react";
import { downloadPDF } from "./utility/pdfExport";

function Planner({ goHome, userData, recommendedCareer }) {
const [goal, setGoal] = useState(
    recommendedCareer ||
    localStorage.getItem("goalpathCareer")||
     ""
    );

useEffect(() => {
    if (recommendedCareer) {
    setGoal(recommendedCareer);
    }
}, [recommendedCareer]);
const [result, setResult] = useState("");

function createPlan() {
const text = goal.trim().toLowerCase();

if (text === "") {
alert("กรุณาพิมพ์เป้าหมายก่อน");
return;
}

let plan = "";

if (
text.includes("computer") ||
text.includes("คอม") ||
text.includes("วิศวะคอม") ||
text.includes("โปรแกรม") ||
text.includes("digital technology")
) {
plan = `
AI Planner

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}
${userData.job ? `อาชีพ: ${userData.job}` : ""}

เป้าหมาย:
Computer Engineer / Software Engineer

แผนระยะสั้น: 1-3 เดือน
• เรียนพื้นฐาน Python
• เรียน HTML / CSS / JavaScript
• ฝึกแก้โจทย์พื้นฐาน
• ทำ Mini Project ง่าย ๆ 1 ชิ้น

แผนระยะกลาง: 6-12 เดือน
• เรียน Data Structure
• ฝึก Algorithm
• ทำ Portfolio
• เข้าร่วมกิจกรรมหรือการแข่งขัน Coding

แผนระยะยาว: 1-3 ปี
• เตรียมสอบ TGAT / TPAT3
• เลือกคณะเป้าหมาย เช่น วิศวกรรมคอมพิวเตอร์ / วิทยาการคอมพิวเตอร์
• ทำ Project จริง

สิ่งที่ควรเริ่มวันนี้:
1. ติดตั้ง VS Code
2. เรียน Python วันละ 30 นาที
3. ทำโปรเจกต์เล็ก เช่น To-do List
`;
} else if (
text.includes("หมอ") ||
text.includes("แพทย์") ||
text.includes("doctor")
) {
plan = `
AI Planner

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}

เป้าหมาย:
แพทย์ / สายสุขภาพ

แผนระยะสั้น: 1-3 เดือน
• ทบทวนชีววิทยา เคมี ฟิสิกส์
• ฝึกอ่านบทความวิทยาศาสตร์
• จัดตารางอ่านหนังสือประจำสัปดาห์

แผนระยะกลาง: 6-12 เดือน
• ทำข้อสอบเก่าย้อนหลัง
• เตรียม A-Level
• สะสมกิจกรรมด้านจิตอาสาหรือสุขภาพ

แผนระยะยาว: 1-3 ปี
• เตรียมสอบเข้าคณะแพทยศาสตร์
• สร้าง Portfolio ด้านวิชาการและจิตอาสา
`;
} else {
plan = `
AI Planner

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}
${userData.job ? `อาชีพ: ${userData.job}` : ""}

เป้าหมาย:
${goal}

แผนระยะสั้น: 1-3 เดือน
• ศึกษาข้อมูลพื้นฐานเกี่ยวกับเป้าหมายนี้
• แบ่งเป้าหมายใหญ่ออกเป็นงานย่อย
• กำหนดเวลาฝึกหรือทำงานอย่างน้อยสัปดาห์ละ 3 วัน

แผนระยะกลาง: 6-12 เดือน
• พัฒนาทักษะหลักที่เกี่ยวข้อง
• ทำ Project หรือผลงานที่จับต้องได้
• ขอคำแนะนำจากครู ผู้เชี่ยวชาญ หรือผู้มีประสบการณ์

แผนระยะยาว: 1-3 ปี
• สร้าง Portfolio หรือหลักฐานความก้าวหน้า
• เตรียมสมัครเรียน สมัครงาน หรือเริ่มต้นเส้นทางตามเป้าหมาย

สิ่งที่ควรเริ่มวันนี้:
1. เขียนเป้าหมายให้ชัดเจน
2. เลือก 1 ทักษะที่ต้องเริ่มฝึก
3. กำหนดเวลาฝึก 30 นาทีต่อวัน
`;
}

setResult(plan);
}

return (
<div style={styles.card}>
<h1>AI Planner</h1>

<button style={styles.secondaryButton} onClick={goHome}>
← กลับเมนู
</button>

<div style={styles.userBox}>
<strong>ผู้ใช้:</strong> {userData.name}
<br />
<strong>อายุ:</strong> {userData.age}
<br />
<strong>ระดับ:</strong> {userData.education}
{userData.job && (
<>
<br />
<strong>อาชีพ:</strong> {userData.job}
</>
)}
</div>

{recommendedCareer && (
<div style={styles.recommendBox}>
เป้าหมายที่ส่งมาจาก GoalPath: {recommendedCareer}
</div>
)}

<p>พิมพ์เป้าหมายที่ต้องการให้ AI วางแผน</p>

<textarea
style={styles.textarea}
placeholder="เช่น อยากเป็น Computer Engineer / อยากเป็นหมอ / อยากเปิดร้านกาแฟ / อยากลดน้ำหนัก"
value={goal}
onChange={(e) => setGoal(e.target.value)}
/>

<br />

<button style={styles.button} onClick={createPlan}>
สร้างแผน
</button>

{result && (
<>
<div id="planner-report">
<pre style={styles.result}>{result}</pre>
</div>

<button
style={styles.button}
onClick={() =>
downloadPDF(
"planner-report",
"Planner_Report.pdf"
)
}
>
ดาวน์โหลด PDF
</button>
</>
)}
</div>
);
}

const styles = {

    recommendBox: {
width: "90%",
margin: "15px auto",
padding: "12px",
borderRadius: "12px",
background: "#dcfce7",
color: "#166534",
fontWeight: "bold",
},

card: {
width: "90%",
maxWidth: "850px",
background: "white",
padding: "30px",
borderRadius: "20px",
boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
textAlign: "center",
},

userBox: {
background: "#eef2ff",
padding: "12px",
borderRadius: "12px",
margin: "15px auto",
textAlign: "left",
width: "90%",
},

textarea: {
width: "90%",
height: "160px",
padding: "12px",
borderRadius: "10px",
border: "1px solid #ccc",
fontSize: "16px",
},

button: {
margin: "12px",
padding: "12px 25px",
border: "none",
borderRadius: "10px",
background: "#4f46e5",
color: "white",
fontSize: "16px",
cursor: "pointer",
},

secondaryButton: {
margin: "12px",
padding: "12px 25px",
border: "none",
borderRadius: "10px",
background: "#64748b",
color: "white",
fontSize: "16px",
cursor: "pointer",
},

result: {
textAlign: "left",
background: "#f8fafc",
padding: "20px",
marginTop: "20px",
borderRadius: "12px",
whiteSpace: "pre-wrap",
fontSize: "16px",
},

};

export default Planner;