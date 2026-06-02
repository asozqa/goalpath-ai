import { useState } from "react";
import html2pdf from "html2pdf.js";
import GoalPath from "./GoalPath";
import Planner from "./Planner";
import ProblemAnalysis from "./ProblemAnalysis";

function App() {
const [page, setPage] = useState("home");
const [name, setName] = useState("");
const [age, setAge] = useState("");
const [education, setEducation] = useState("");
const [job, setJob] = useState("");
const [recommendedCareer, setRecommendedCareer] = useState("");

const userData = {
name,
age,
education,
job,
};

function goNextFromRegister() {
const textOnly = /^[A-Za-zก-๙\s]+$/;

if (name.trim() === "") {
alert("กรุณากรอกชื่อ");
return;
}

if (!textOnly.test(name)) {
alert("ชื่อต้องเป็นตัวอักษรเท่านั้น");
return;
}

if (age.trim() === "") {
alert("กรุณากรอกอายุ");
return;
}

if (!/^\d+$/.test(age)) {
alert("อายุต้องเป็นตัวเลข");
return;
}

if (Number(age) < 9 || Number(age) > 100) {
alert("อายุต้องอยู่ระหว่าง 9 - 100 ปี");
return;
}

if (education === "") {
alert("กรุณาเลือกระดับการศึกษา");
return;
}

if (education === "อาชีพ") {
if (job.trim() === "") {
alert("กรุณากรอกอาชีพ");
return;
}

if (!textOnly.test(job)) {
alert("อาชีพต้องเป็นตัวอักษรเท่านั้น");
return;
}
}

setPage("tutorialChoice");
}

return (
<div style={styles.page}>
{page === "home" && (
<div style={styles.card}>
<h1>FuturePath AI</h1>
<p>AI วิเคราะห์ตัวตน วิเคราะห์ปัญหา และวางแผนเป้าหมายสำหรับทุกวัย</p>
<button style={styles.button} onClick={() => setPage("register")}>
เริ่มใช้งาน
</button>
</div>
)}

{page === "register" && (
<div style={styles.card}>
<h1>สมัคร / เริ่มต้น</h1>

<input
style={styles.input}
placeholder="ชื่อ"
value={name}
onChange={(e) => setName(e.target.value)}
/>

<input
style={styles.input}
placeholder="อายุ"
value={age}
onChange={(e) => setAge(e.target.value)}
/>

<select
style={styles.input}
value={education}
onChange={(e) => {
setEducation(e.target.value);
if (e.target.value !== "อาชีพ") setJob("");
}}
>
<option value="">เลือกระดับการศึกษา</option>
<option value="ป.4-6">ป.4-6</option>
<option value="ม.1-3">ม.1-3</option>
<option value="ม.4-6">ม.4-6</option>
<option value="อาชีพ">อาชีพ</option>
</select>

{education === "อาชีพ" && (
<input
style={styles.input}
placeholder="กรอกอาชีพ"
value={job}
onChange={(e) => setJob(e.target.value)}
/>
)}

<button style={styles.button} onClick={goNextFromRegister}>
ถัดไป
</button>
</div>
)}

{page === "tutorialChoice" && (
<div style={styles.card}>
<h1>ต้องการดูวิธีใช้งานไหม?</h1>
<button style={styles.button} onClick={() => setPage("tutorial")}>
ดู Tutorial
</button>
<button style={styles.secondaryButton} onClick={() => setPage("menu")}>
ไม่ดู
</button>
</div>
)}

{page === "tutorial" && (
<div style={styles.card}>
<h1>วิธีใช้งาน</h1>
<p>1. เลือกฟีเจอร์ที่ต้องการ</p>
<p>2. กรอกข้อมูลหรือเป้าหมาย</p>
<p>3. ให้ AI วิเคราะห์</p>
<p>4. ดูผลลัพธ์และแผนที่เหมาะสม</p>

<button style={styles.button} onClick={() => setPage("menu")}>
เข้าใช้งาน
</button>
</div>
)}

{page === "menu" && (
<div style={styles.card}>
<h1>เลือกฟีเจอร์</h1>

<button style={styles.featureButton} onClick={() => setPage("goalpath")}>
GoalPath AI
<br />
<small>เหมาะสำหรับประถม / มัธยม</small>
</button>

<button style={styles.featureButton} onClick={() => setPage("problem")}>
Problem Analysis AI
<br />
<small>วิเคราะห์ปัญหาทั่วไป</small>
</button>

<button style={styles.featureButton} onClick={() => setPage("planner")}>
AI Planner
<br />
<small>วางแผนเป้าหมายทุกประเภท</small>
</button>
</div>
)}

{page === "goalpath" && (
<GoalPath
goHome={() => setPage("menu")}
userData={userData}
setRecommendedCareer={setRecommendedCareer}
goPlanner={() => setPage("planner")}
/>
)}

{page === "problem" && (
<ProblemAnalysis goHome={() => setPage("menu")} userData={userData} />
)}

{page === "planner" && (
<Planner
goHome={() => setPage("menu")}
userData={userData}
recommendedCareer={recommendedCareer}
/>
)}
</div>
);
}

const styles = {
page: {
minHeight: "100vh",
background: "#eef2ff",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "20px",
fontFamily: "Arial",
},
card: {
width: "90%",
maxWidth: "700px",
background: "white",
padding: "30px",
borderRadius: "20px",
boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
textAlign: "center",
},
input: {
width: "90%",
padding: "12px",
margin: "8px",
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
featureButton: {
width: "90%",
margin: "10px",
padding: "18px",
border: "none",
borderRadius: "14px",
background: "#312e81",
color: "white",
fontSize: "18px",
cursor: "pointer",
},
};

export default App;