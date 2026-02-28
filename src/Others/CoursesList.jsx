import React from "react";

const CoursesList = ({ data }) => {
  const BCAData = data.filter((item) => item.course === "BCA");
  const MCAData = data.filter((item) => item.course === "MCA");
  const BtechData = data.filter((item) => item.course === "BTech");
  const MBAData = data.filter((item) => item.course === "MBA");
  const BBAData = data.filter((item) => item.course === "BBA");

  return (
    <div
      style={{
        background: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#2c3e50",
          fontWeight: "600",
        }}
      >
        📘 Course Wise Student Count
      </h2>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#34495e", color: "white" }}>
              <th style={thStyle}>Course</th>
              <th style={thStyle}>Total Students</th>
            </tr>
          </thead>

          <tbody>
            <tr style={rowStyle}>
              <td style={tdStyle}>BCA</td>
              <td style={tdStyle}>{BCAData.length}</td>
            </tr>

            <tr style={rowStyle}>
              <td style={tdStyle}>MCA</td>
              <td style={tdStyle}>{MCAData.length}</td>
            </tr>

            <tr style={rowStyle}>
              <td style={tdStyle}>BTech</td>
              <td style={tdStyle}>{BtechData.length}</td>
            </tr>

            <tr style={rowStyle}>
              <td style={tdStyle}>MBA</td>
              <td style={tdStyle}>{MBAData.length}</td>
            </tr>

            <tr style={rowStyle}>
              <td style={tdStyle}>BBA</td>
              <td style={tdStyle}>{BBAData.length}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: "12px",
  fontWeight: "500",
};

const tdStyle = {
  padding: "12px",
  fontSize: "15px",
};

const rowStyle = {
  borderBottom: "1px solid #ddd",
};

export default CoursesList;