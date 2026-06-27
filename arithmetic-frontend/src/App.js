import React, { useState } from "react";
function App() {
 const [num1, setNum1] = useState("");
 const [num2, setNum2] = useState("");
 const [result, setResult] = useState("");
 const handleAdd = async () => {
 if (num1 === "" || num2 === "") {
 alert("Please enter both numbers");
 return;
 }
 try {
 const response = await fetch("http://127.0.0.1:8000/add", {
 method: "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify({
 num1: Number(num1),
 num2: Number(num2)
 })
 });
 if (!response.ok) {
 throw new Error("API request failed");
 }
 const data = await response.json();
 setResult(data.result);
 } catch (error) {
 console.error("Error calling API:", error);
 alert("API call failed");
 }
 };
 const handleClear = () => {
 setNum1("");
 setNum2("");
 setResult("");
 };
 return (
 <div style={{ padding: "30px", fontFamily: "Arial" }}>
 <h2>Add Two Numbers - React + FastAPI</h2>
 <div style={{ marginBottom: "10px" }}>
 <label>Number 1: </label>
 <input
 type="number"
 value={num1}
 onChange={(e) => setNum1(e.target.value)}
 />
 </div>
 <div style={{ marginBottom: "10px" }}>
 <label>Number 2: </label>
 <input
 type="number"
 value={num2}
 onChange={(e) => setNum2(e.target.value)}
 />
 </div>
 <div style={{ marginBottom: "10px" }}>
 <button onClick={handleAdd}>Add</button>
 <button onClick={handleClear} style={{ marginLeft: "10px" }}>
 Clear
 </button>
 </div>
 <div>
 <label>Result: </label>
 <input type="text" value={result} readOnly />
 </div>
 </div>
 );
}
export default App;