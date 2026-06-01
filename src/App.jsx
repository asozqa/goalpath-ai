import { useState } from "react";
import GoalPath from "./GoalPath";
import Planner from "./Planner";
import ProblemAnalysis from "./ProblemAnalysis";

function App() {
const [page, setPage] = useState("home");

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
<input style={styles.input} placeholder="ชื่อผู้ใช้" />
<input style={styles.input} placeholder="อายุ" />
<input style={styles.input} placeholder="ระดับชั้น / อาชีพ" />
<button style={styles.button} onClick={() => setPage("tutorialChoice")}>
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
<p>2. กรอกข้อมูล / ปัญหา / เป้าหมาย</p>
<p>3. ให้ AI วิเคราะห์หรือวางแผน</p>
<p>4. ดูผลลัพธ์และ LifeMap</p>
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
<GoalPath goHome={() => setPage("menu")} />
)}

{page === "problem" && (
<ProblemAnalysis goHome={() => setPage("menu")} />
)}

{page === "planner" && (
<Planner goHome={() => setPage("menu")} />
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
fontFamily: "Arial",
padding: "20px",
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