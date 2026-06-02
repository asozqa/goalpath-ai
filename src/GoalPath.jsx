import html2pdf from "html2pdf.js";
import { useState } from "react";

const sections = [
{
title: "Step 1/8: ความสนใจด้านเทคโนโลยี",
questions: [
"ฉันชอบคอมพิวเตอร์",
"ฉันชอบเขียนโปรแกรม",
"ฉันชอบ AI",
"ฉันชอบ Cyber Security",
"ฉันชอบคณิตศาสตร์",
"ฉันชอบวิทยาศาสตร์",
"ฉันชอบธุรกิจ",
"ฉันชอบศิลปะ",
],
},
{
title: "Step 2/8: RIASEC",
questions: [
"ฉันชอบซ่อมหรือประกอบอุปกรณ์",
"ฉันชอบวิเคราะห์ปัญหา",
"ฉันชอบทดลองค้นคว้า",
"ฉันชอบคิดไอเดียใหม่",
"ฉันชอบช่วยเหลือผู้อื่น",
"ฉันชอบเป็นผู้นำ",
"ฉันชอบโน้มน้าวคน",
"ฉันชอบจัดระเบียบข้อมูล",
],
},
{
title: "Step 3/8: รูปแบบการเรียนรู้",
questions: [
"ฉันชอบเรียนรู้สิ่งใหม่ด้วยตัวเอง",
"ฉันชอบค้นคว้าข้อมูลนอกห้องเรียน",
"ฉันชอบแก้โจทย์ยาก",
"ฉันชอบวิเคราะห์ข้อมูล",
"ฉันชอบทดลองและพิสูจน์",
"ฉันชอบวิชาเทคโนโลยี",
"ฉันชอบการเรียนแบบลงมือทำ",
"ฉันชอบแข่งขันทางวิชาการ",
],
},
{
title: "Step 4/8: บุคลิกภาพ",
questions: [
"ฉันกล้าตัดสินใจ",
"ฉันชอบเป็นผู้นำ",
"ฉันชอบทำงานเป็นทีม",
"ฉันรับฟังความคิดเห็นของผู้อื่น",
"ฉันสามารถปรับตัวได้ดี",
"ฉันมีความรับผิดชอบ",
"ฉันทำงานจนเสร็จตามเป้าหมาย",
"ฉันชอบวางแผนก่อนลงมือทำ",
],
},
{
title: "Step 5/8: รูปแบบการทำงาน",
questions: [
"ฉันชอบทำงานคนเดียว",
"ฉันชอบทำงานเป็นทีม",
"ฉันชอบความมั่นคง",
"ฉันชอบความท้าทาย",
"ฉันชอบทำงานอิสระ",
"ฉันชอบทำงานภายใต้แรงกดดัน",
"ฉันชอบแก้ปัญหาเฉพาะหน้า",
"ฉันชอบเรียนรู้ตลอดเวลา",
],
},
{
title: "Step 6/8: จุดแข็ง",
questions: [
"ฉันเก่งคณิตศาสตร์",
"ฉันเก่งการสื่อสาร",
"ฉันเก่งการคิดวิเคราะห์",
"ฉันเก่งการแก้ปัญหา",
"ฉันเก่งการใช้เทคโนโลยี",
"ฉันเก่งการนำเสนอ",
"ฉันเก่งการบริหารเวลา",
"ฉันเก่งการทำงานร่วมกับผู้อื่น",
],
},
{
title: "Step 7/8: เป้าหมายชีวิต",
questions: [
"ฉันอยากเข้ามหาวิทยาลัย",
"ฉันสนใจสายอาชีพ",
"ฉันอยากทำธุรกิจส่วนตัว",
"ฉันอยากทำงานด้านเทคโนโลยี",
"ฉันอยากทำงานต่างประเทศ",
"ฉันอยากมีรายได้สูง",
"ฉันอยากสร้างนวัตกรรมใหม่",
"ฉันอยากช่วยเหลือสังคม",
],
},
{
title: "Step 8/8: ทักษะอนาคต",
questions: [
"ฉันใช้คอมพิวเตอร์ได้ดี",
"ฉันเรียนรู้โปรแกรมใหม่ได้เร็ว",
"ฉันสื่อสารได้ดี",
"ฉันคิดอย่างเป็นระบบ",
"ฉันชอบทำโครงการระยะยาว",
"ฉันสามารถเรียนรู้จากความผิดพลาดได้",
"ฉันสนใจเทคโนโลยีใหม่",
"ฉันชอบสร้างผลงานของตัวเอง",
],
},
];

function GoalPath({ 
    goHome, 
    userData,
setRecommendedCareer,
goPlanner,
 }) {
const totalQuestions = sections.reduce(
(sum, section) => sum + section.questions.length,
0
);

const [step, setStep] = useState(0);
const [answers, setAnswers] = useState(Array(totalQuestions).fill(3));
const [result, setResult] = useState("");
const [careerResult, setCareerResult] = useState("");
const [careerPercent, setCareerPercent] = useState(0);
const [topCareers, setTopCareers] = useState([]);

const currentSection = sections[step];
const progress = ((step + 1) / sections.length) * 100;

function getQuestionIndex(sectionIndex, questionIndex) {
let index = 0;

for (let i = 0; i < sectionIndex; i++) {
index += sections[i].questions.length;
}

return index + questionIndex;
}

function handleAnswerChange(index, value) {
const newAnswers = [...answers];
newAnswers[index] = Number(value);
setAnswers(newAnswers);
}
 function downloadPDF() {
    const element = document.getElementById("goalpath-report");
    html2pdf()
    .from(element)
    .save("goalpath_Report.pdf");
    }
    
function analyze()  {
const score = answers.reduce((sum, value) => sum + value, 0);

let career = "Technology Related Career";
let percent = 75;

let topCareers = [
{ name: "Technology Related Career", percent: 75 },
{ name: "Software Engineer", percent: 72 },
{ name: "Data Scientist", percent: 68 },
];

if (score >= 250) {
career = "Computer Engineer";
percent = 92;

topCareers = [
{ name: "Computer Engineer", percent: 92 },
{ name: "Software Engineer", percent: 88 },
{ name: "Data Scientist", percent: 82 },
];
}
else if (score >= 210) {
career = "Software Engineer";
percent = 86;

topCareers = [
{ name: "Software Engineer", percent: 86 },
{ name: "Computer Engineer", percent: 84 },
{ name: "Data Scientist", percent: 79 },
];
}
else if (score >= 170) {
career = "Digital Technology";
percent = 78;

topCareers = [
{ name: "Digital Technology", percent: 78 },
{ name: "Software Engineer", percent: 75 },
{ name: "UX/UI Designer", percent: 70 },
];
}

setCareerResult(career);
setCareerPercent(percent);
setTopCareers(topCareers);
if (typeof setRecommendedCareer === "function") {
    setRecommendedCareer(career);
}
localStorage.setItem("goalpathCareer", career);
localStorage.setItem("goalpathPercent", percent);
localStorage.setItem("goalpathScore", score);

setResult(`
ผลวิเคราะห์ GoalPath AI

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}
${userData.job ? `อาชีพ: ${userData.job}` : ""}

คะแนนรวม: ${score} / ${totalQuestions * 5}

อาชีพ / เส้นทางที่เหมาะสม:
1. ${career} (${percent}%)
2. Software Engineer
3. Data Scientist

จุดแข็ง:
- สนใจเทคโนโลยี
- มีแนวโน้มชอบการแก้ปัญหา
- เหมาะกับการเรียนรู้แบบลงมือทำ
- มีศักยภาพด้านการคิดวิเคราะห์

จุดที่ควรพัฒนา:
- ฝึกทำ Project จริง
- ฝึกการสื่อสาร
- สะสมผลงานลง Portfolio
- ฝึกวางแผนระยะยาว

LifeMap เบื้องต้น:

ปีที่ 1
- เรียน Python
- เรียน HTML / CSS
- ทำ Mini Project

ปีที่ 2
- เรียน Data Structure
- ทำ Portfolio
- เข้าร่วมกิจกรรมหรือการแข่งขัน

ปีที่ 3
- เตรียมสอบเข้ามหาวิทยาลัย
- เตรียม TGAT / TPAT3
- เลือกคณะและมหาวิทยาลัยเป้าหมาย
`);
}

return (
<div style={styles.card}>
<h1>GoalPath AI</h1>

<button style={styles.secondaryButton} onClick={goHome}>
← กลับเมนู
</button>

<p>เหมาะสำหรับนักเรียนประถม - มัธยม</p>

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


{!result && (
<>
<div style={styles.progressContainer}>
<div
style={{
...styles.progressBar,
width: `${progress}%`,
}}
/>
</div>

<p>{Math.round(progress)}%</p>

<h2>{currentSection.title}</h2>

<p>ให้คะแนน 1 - 5 | 1 = ไม่ชอบเลย, 5 = ชอบมาก</p>

{currentSection.questions.map((question, index) => {
const realIndex = getQuestionIndex(step, index);

return (
<div key={realIndex} style={styles.questionBox}>
<p>
{realIndex + 1}. {question}
</p>

<select
value={answers[realIndex]}
onChange={(e) =>
handleAnswerChange(realIndex, e.target.value)
}
style={styles.select}
>
<option value="1">1</option>
<option value="2">2</option>
<option value="3">3</option>
<option value="4">4</option>
<option value="5">5</option>
</select>
</div>
);
})}

<div>
{step > 0 && (
<button
style={styles.secondaryButton}
onClick={() => setStep(step - 1)}
>
ย้อนกลับ
</button>
)}

{step < sections.length - 1 ? (
<button style={styles.button} onClick={() => setStep(step + 1)}>
ถัดไป
</button>
) : (
<button style={styles.button} onClick={analyze}>
วิเคราะห์ผล
</button>
)}
</div>
</>
)}

{result && (
<>
<div id="goalpath-report">
<div style={styles.dashboard}>
<h2>🎯 ผลวิเคราะห์อาชีพ</h2>
<div style={styles.matchBox}>
<h3>Career Match</h3>

<div style={styles.matchPercent}>
{careerPercent}%
</div>

<div style={styles.progressOuter}>
<div
style={{
...styles.progressInner,
width: `${careerPercent}%`,
}}
/>
</div>
<div style={styles.rankBox}>
<h3>🏆 Top Career Match</h3>

{topCareers.map((item, index) => (
<div key={index} style={styles.rankItem}>
<span>
#{index + 1} {item.name}
</span>

<strong>{item.percent}%</strong>
</div>
))}
</div>

<p>{careerResult}</p>
</div>


<div style={styles.infoBox}>
<h3>⭐ จุดแข็ง</h3>
<ul>
<li>สนใจเทคโนโลยี</li>
<li>มีแนวโน้มชอบการแก้ปัญหา</li>
<li>เหมาะกับการเรียนรู้แบบลงมือทำ</li>
<li>มีศักยภาพด้านการคิดวิเคราะห์</li>
</ul>
</div>

<div style={styles.infoBox}>
<h3>📈 จุดที่ควรพัฒนา</h3>
<ul>
<li>ฝึกทำ Project จริง</li>
<li>ฝึกการสื่อสาร</li>
<li>สะสมผลงานลง Portfolio</li>
<li>ฝึกวางแผนระยะยาว</li>
</ul>
</div>

<pre style={styles.result}>{result}</pre>
</div>
</div>

<button style={styles.button} onClick={() => setResult("")}>
กลับไปแก้คำตอบ
</button>
<button style={styles.button} onClick={goPlanner}>
    สร้างแผนต่อใน Ai Planner
</button>
<button
 style={styles.button}
  onClick={downloadPDF}
  > ดาวน์โหลด PDF
  </button>
</>
)}
</div>
);
}

const styles = {
    rankBox: {
background: "#f8fafc",
padding: "15px",
borderRadius: "12px",
marginBottom: "20px",
},

rankItem: {
display: "flex",
justifyContent: "space-between",
padding: "10px 0",
borderBottom: "1px solid #ddd",
},

    matchBox: {
background: "#eef2ff",
padding: "20px",
borderRadius: "15px",
marginBottom: "20px",
textAlign: "center",
},

matchPercent: {
fontSize: "48px",
fontWeight: "bold",
color: "#4f46e5",
},

progressOuter: {
width: "100%",
height: "20px",
background: "#dbeafe",
borderRadius: "999px",
overflow: "hidden",
marginTop: "10px",
marginBottom: "10px",
},

progressInner: {
height: "100%",
background: "#4f46e5",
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
progressContainer: {
width: "90%",
height: "14px",
background: "#e5e7eb",
borderRadius: "999px",
margin: "15px auto",
overflow: "hidden",
},
progressBar: {
height: "100%",
background: "#4f46e5",
borderRadius: "999px",
},
questionBox: {
padding: "12px",
margin: "10px 0",
border: "1px solid #ddd",
borderRadius: "10px",
textAlign: "left",
},
select: {
padding: "8px",
borderRadius: "8px",
},
dashboard: {
textAlign: "left",
marginTop: "20px",
},
careerCard: {
background: "#eef2ff",
padding: "20px",
borderRadius: "15px",
textAlign: "center",
marginBottom: "20px",
},
infoBox: {
background: "#f8fafc",
padding: "15px",
borderRadius: "12px",
marginBottom: "15px",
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
borderRadius: "12px",
whiteSpace: "pre-wrap",
fontSize: "16px",
},
};

export default GoalPath;