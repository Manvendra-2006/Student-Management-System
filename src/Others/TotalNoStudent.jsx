import React from "react";

const TotalNoStudent = ({ data }) => {
  const uniqueCourse = new Set(data.map((item) => item.course));
  const Size = uniqueCourse.size;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        marginTop: "40px",
        flexWrap: "wrap",
      }}
    >
      {/* Total Students Card */}
      <div
        style={{
          width: "260px",
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            margin: "0",
            fontSize: "16px",
            color: "#555",
            fontWeight: "500",
          }}
        >
          Total Students
        </h3>

        <h1
          style={{
            marginTop: "10px",
            color: "#3498db",
            fontSize: "36px",
          }}
        >
          {data.length}
        </h1>
      </div>

      {/* Total Courses Card */}
      <div
        style={{
          width: "260px",
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            margin: "0",
            fontSize: "16px",
            color: "#555",
            fontWeight: "500",
          }}
        >
          Total Courses
        </h3>

        <h1
          style={{
            marginTop: "10px",
            color: "#27ae60",
            fontSize: "36px",
          }}
        >
          {Size}
        </h1>
      </div>
    </div>
  );
};

export default TotalNoStudent;