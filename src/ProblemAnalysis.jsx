import { useState } from "react";
import { downloadPDF } from "./utility/pdfExport";
function ProblemAnalysis({ goHome, userData }) {
const [problem, setProblem] = useState("");
const [result, setResult] = useState("");

function analyzeProblem() {
if (problem.trim() === "") {
alert("กรุณาพิมพ์ปัญหาก่อน");
return;
}

setResult(`
Problem Analysis AI

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}
${userData.job ? `อาชีพ: ${userData.job}` : ""}

ปัญหา:
${problem}

สาเหตุที่เป็นไปได้:
• เป้าหมายยังไม่ชัดเจน
• ขาดแผนการลงมือทำ
• ขาดข้อมูลหรือแนวทางที่ถูกต้อง
• มีข้อจำกัดด้านเวลา ทักษะ หรือทรัพยากร

ผลกระทบ:
• ทำให้ตัดสินใจช้า
• เสียโอกาสในการพัฒนา
• เกิดความเครียดหรือความกังวล
• ทำให้เป้าหมายสำเร็จยากขึ้น

แนวทางแก้ไข:
1. แยกปัญหาออกเป็นส่วนย่อย
2. หาสาเหตุหลักของปัญหา
3. ตั้งเป้าหมายที่วัดผลได้
4. วางแผนแก้ไขทีละขั้น
5. ติดตามผลและปรับแผน

คำแนะนำเบื้องต้น:
เริ่มจากเลือกปัญหาที่สำคัญที่สุด 1 อย่าง แล้ววางแผนแก้ภายใน 7 วัน
`);
}

return (
<div style={styles.card}>
<h1>Problem Analysis AI</h1>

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

<p>พิมพ์ปัญหาที่ต้องการให้ AI วิเคราะห์</p>

<textarea
style={styles.textarea}
placeholder="เช่น เรียนไม่ทันเพื่อน / ไม่รู้จะเลือกคณะอะไร / อยากเปิดร้านแต่ไม่รู้เริ่มยังไง"
value={problem}
onChange={(e) => setProblem(e.target.value)}
/>

<br />

<button style={styles.button} onClick={analyzeProblem}>
วิเคราะห์ปัญหา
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

export default ProblemAnalysis;