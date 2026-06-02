import { useState } from "react";

const sections = [
{
title: "Step 1/5: ความสนใจ",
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
title: "Step 2/5: RIASEC",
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
title: "Step 3/5: รูปแบบการทำงาน",
questions: [
"ฉันชอบทำงานคนเดียว",
"ฉันชอบทำงานเป็นทีม",
"ฉันชอบความมั่นคง",
"ฉันชอบความท้าทาย",
"ฉันชอบทำงานอิสระ",
],
},
{
title: "Step 4/5: จุดแข็ง",
questions: [
"ฉันเก่งคณิตศาสตร์",
"ฉันเก่งการสื่อสาร",
"ฉันเก่งการคิดวิเคราะห์",
"ฉันเก่งการแก้ปัญหา",
"ฉันเก่งการใช้เทคโนโลยี",
],
},
{
title: "Step 5/5: เป้าหมาย",
questions: [
"ฉันอยากเข้ามหาวิทยาลัย",
"ฉันสนใจสายอาชีพ",
"ฉันอยากทำธุรกิจส่วนตัว",
"ฉันอยากทำงานด้านเทคโนโลยี",
"ฉันอยากทำงานต่างประเทศ",
],
},
];

function GoalPath({ goHome, userData }) {
const totalQuestions = sections.reduce(
(sum, section) => sum + section.questions.length,
0
);

const [step, setStep] = useState(0);
const [answers, setAnswers] = useState(Array(totalQuestions).fill(3));
const [result, setResult] = useState("");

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

function analyze() {
const score = answers.reduce((sum, value) => sum + value, 0);

let career = "Technology Related Career";
let percent = 75;

if (score >= 110) {
career = "Computer Engineer";
percent = 92;
} else if (score >= 90) {
career = "Software Engineer";
percent = 86;
} else if (score >= 70) {
career = "Digital Technology";
percent = 78;
}

setResult(`
ผลวิเคราะห์ GoalPath AI

ข้อมูลผู้ใช้:
ชื่อ: ${userData.name}
อายุ: ${userData.age}
ระดับ: ${userData.education}
${userData.job ? `อาชีพ: ${userData.job}` : ""}

อาชีพ / เส้นทางที่เหมาะสม:
1. ${career} (${percent}%)
2. Software Engineer
3. Data Scientist

จุดแข็ง:
- สนใจเทคโนโลยี
- มีแนวโน้มชอบการแก้ปัญหา
- เหมาะกับการเรียนรู้แบบลงมือทำ

จุดที่ควรพัฒนา:
- ฝึกทำ Project จริง
- ฝึกการสื่อสาร
- สะสมผลงานลง Portfolio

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
<pre style={styles.result}>{result}</pre>
<button style={styles.button} onClick={() => setResult("")}>
กลับไปแก้คำตอบ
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