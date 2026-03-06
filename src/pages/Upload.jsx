import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function Upload() {
  const [data, setData] = useState(null);
  const [fileName, setFileName] = useState("");

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      setData(json);
    };
    reader.readAsArrayBuffer(file);
  }

  return (
    <div>
      <h1 className="page-title">Upload</h1>
      <div className="card">
        <label
          style={{
            display: "inline-block",
            padding: "0.625rem 1.25rem",
            background: "#4a4ae8",
            color: "#fff",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: "0.875rem",
          }}
        >
          Choose Excel File
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFile}
            style={{ display: "none" }}
          />
        </label>
        {fileName && (
          <span style={{ marginLeft: "1rem", color: "#aaa" }}>{fileName}</span>
        )}
      </div>

      {data && (
        <div className="card" style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.8125rem",
            }}
          >
            <thead>
              <tr>
                {data[0]?.map((header, i) => (
                  <th
                    key={i}
                    style={{
                      textAlign: "left",
                      padding: "0.5rem",
                      borderBottom: "1px solid #333",
                      color: "#fff",
                    }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.slice(1).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      style={{
                        padding: "0.5rem",
                        borderBottom: "1px solid #1a1a1a",
                        color: "#aaa",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
