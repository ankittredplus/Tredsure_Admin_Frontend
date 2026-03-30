import React, { useState, useEffect } from "react";
import "./SLA.css";

export default function SLA() {
  const [html, setHtml] = useState("");
  const [agreements, setAgreements] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [paginatedHtml, setPaginatedHtml] = useState([]);

  const handleSave = () => {
    const newAgreement = {
      html,
      date: new Date().toLocaleDateString(),
    };
    setAgreements((prev) => [newAgreement, ...prev]);
 
    setHtml("");
  };

  const loadAgreement = (item) => {
    setHtml(item.html);
  };
const cleanedHtml = html
  .replace(/<!DOCTYPE[^>]*>/gi, "")
  .replace(/<\/?html[^>]*>/gi, "")
  .replace(/<\/?head[^>]*>[\s\S]*?<\/head>/gi, "") // 🔥 remove head completely
  .replace(/<\/?body[^>]*>/gi, "");


useEffect(() => {
  if (!html) {
    setPaginatedHtml([]);
    setCurrentPage(0);
    return;
  }

  const temp = document.createElement("div");

  const cleanedHtml = html
    .replace(/<!DOCTYPE[^>]*>/gi, "")
    .replace(/<\/?html[^>]*>/gi, "")
    .replace(/<\/?head[^>]*>[\s\S]*?<\/head>/gi, "")
    .replace(/<\/?body[^>]*>/gi, "");

  temp.innerHTML = cleanedHtml;

  // ✅ ONLY actual page divs (ignore anything weird)
  const pages = Array.from(temp.children).filter(
    (el) => el.tagName === "DIV"
  );

  const result = pages.map((el) => el.outerHTML);

  console.log("PAGES:", result); // 👈 DEBUG

  setPaginatedHtml(result);
  setCurrentPage(0);
}, [html]);

  return (
    <div className="sla-container">
      
      {/* LEFT */}
      <div className="sla-left">
        <div className="sla-card">
          <h3>Add a new SLA agreement</h3>

          <textarea
            placeholder="Enter SLS agreement (Code)"
            value={cleanedHtml}
            onChange={(e) => setHtml(e.target.value)}
            className="sla-textarea"
          />

          <button onClick={handleSave} className="sla-save">
            Save
          </button>
        </div>

        <div className="sla-card">
          <h3>Old SLS agreement</h3>
          <div className="sla-history">
            {agreements.map((item, i) => (
              <button
                key={i}
                className="sla-chip"
                onClick={() => loadAgreement(item)}
              >
                {item.date}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="sla-right">
        <div className="preview-container">
          <div className="preview">
            {paginatedHtml.length > 0 ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: paginatedHtml[currentPage],
                }}
              />
            ) : (
              <p style={{ color: "black" }}>No Preview</p>
            )}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 0}
          >
            ◀
          </button>

          <span>
            {paginatedHtml.length > 0
              ? `${currentPage + 1} / ${paginatedHtml.length}`
              : "0 / 0"}
          </span>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage >= paginatedHtml.length - 1}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}