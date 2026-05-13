import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Video, Zap } from "lucide-react";

const API = "http://localhost:8000";

export default function URLInput({ onLoading, onQuizReady }) {
  const [url, setUrl] = useState("");
  const [numQ, setNumQ] = useState(3);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!url.trim()) return toast.error("Paste a YouTube URL first");
    if (!url.includes("youtube.com") && !url.includes("youtu.be"))
      return toast.error("Must be a YouTube URL");

    setLoading(true);
    onLoading();

    try {
      const res = await axios.post(`${API}/generate-quiz`, {
        youtube_url: url.trim(),
        num_questions: numQ,
      });
      onQuizReady(res.data.quiz);
    } catch (err) {
      const msg = err.response?.data?.detail || "Something went wrong";
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.25rem" }}>
        <Video size={18} color="var(--accent)" />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "15px" }}>
          YouTube URL
        </span>
      </div>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
        placeholder="https://youtube.com/watch?v=..."
        style={{
          width: "100%",
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-sm)",
          padding: "12px 14px",
          color: "var(--text)",
          fontSize: "13px",
          marginBottom: "1rem",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.25rem" }}>
        <label style={{ color: "var(--text-muted)", fontSize: "12px", whiteSpace: "nowrap" }}>
          Questions per type:
        </label>
        {[2, 3, 5].map((n) => (
          <button
            key={n}
            onClick={() => setNumQ(n)}
            style={{
              padding: "6px 16px",
              borderRadius: "var(--radius-sm)",
              border: `1px solid ${numQ === n ? "var(--accent)" : "var(--border)"}`,
              background: numQ === n ? "rgba(124,106,247,0.15)" : "transparent",
              color: numQ === n ? "var(--accent)" : "var(--text-muted)",
              fontSize: "13px",
              transition: "all 0.15s",
            }}
          >
            {n}
          </button>
        ))}
        <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>
          → {numQ * 3} total questions
        </span>
      </div>

      <button className="btn-primary" onClick={handleGenerate} disabled={loading}>
        <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <Zap size={14} />
          Generate Quiz
        </span>
      </button>

      <p style={{ color: "var(--text-muted)", fontSize: "11px", marginTop: "1rem" }}>
        ⚠️ First run downloads Whisper model (~150MB). Subsequent runs are faster.
      </p>
    </div>
  );
}
