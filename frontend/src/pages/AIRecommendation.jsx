
// import { useState } from "react";
// import API from "../services/api";

// export default function AIRecommendation() {
//   const [result, setResult] = useState("");
//   const [loading, setLoading] = useState(false);

//   const generateAI = async () => {
//     setLoading(true);

//     try {
//       const res = await API.post("/ai/recommend");
//       setResult(res.data.result);
//     } catch (err) {
//       setResult("AI Error");
//     }

//     setLoading(false);
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>AI Recommendation Engine (OpenRouter)</h1>

//       <button onClick={generateAI}>
//         Generate AI Analysis
//       </button>

//       {loading && <p>Thinking with AI...</p>}

//       <pre style={{
//         marginTop: 20,
//         background: "#1e293b",
//         padding: 20,
//         borderRadius: 10,
//         whiteSpace: "pre-wrap"
//       }}>
//         {result}
//       </pre>
//     </div>
//   );
// }
// import { useState } from "react";
// import API from "../services/api";

// export default function AIRecommendation() {
//   const [text, setText] = useState("");
//   const [rankings, setRankings] = useState([]);

//   const generateAI = async () => {
//     const res = await API.post("/ai/recommend");

//     const output = res.data.result;
//     setText(output);

//     // 🔥 Parse ranking lines
//     const lines = output.split("\n");

//     const parsed = lines
//       .filter(l => l.includes("."))
//       .map(l => {
//         const match = l.match(/\d+\.\s*(.*)\s*\(Score:\s*(\d+)\)/);

//         if (match) {
//           return {
//             name: match[1],
//             score: Number(match[2])
//           };
//         }
//         return null;
//       })
//       .filter(Boolean);

//     setRankings(parsed);
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>AI Ranking System</h1>

//       <button onClick={generateAI}>
//         Generate AI Ranking
//       </button>

//       {/* 🔥 Ranking Cards */}
//       <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
//         {rankings.map((r, i) => (
//           <div key={i} style={{
//             background: "#1e293b",
//             padding: 20,
//             borderRadius: 10,
//             minWidth: 150
//           }}>
//             <h3>Top {i + 1}</h3>
//             <p>{r.name}</p>
//             <p>Score: {r.score}</p>
//           </div>
//         ))}
//       </div>

//       {/* Raw AI output */}
//       <pre style={{
//         marginTop: 20,
//         background: "#0f172a",
//         padding: 20,
//         border: "1px solid gray"
//       }}>
//         {text}
//       </pre>
//     </div>
//   );
// }
import { useState } from "react";
import API from "../services/api";

export default function AIRecommendation() {
  const [result, setResult] = useState("");

  const generate = async () => {
    const res = await API.post("/ai/recommend");
    setResult(res.data.result);
  };

  return (
    <div style={{ padding: 30 }}>
      <div className="title">AI Recommendations</div>

      <button onClick={generate}>Generate AI Report</button>

      <div className="card" style={{ marginTop: 20 }}>
        <pre style={{ whiteSpace: "pre-wrap" }}>
          {result}
        </pre>
      </div>
    </div>
  );
}