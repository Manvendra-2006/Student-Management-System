import React from "react";
import Header from "../Others/Header";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const StudentList = ({ Data }) => {
  const SortData = Data.sort((a, b) => a.marks - b.marks);

  function ConfirmDeleteStudent(id) {
    const confirmDelete = window.confirm(
      "Are you sure want to delete this student"
    );
    if (confirmDelete) {
      DeleteStudent(id);
    }
  }

  async function DeleteStudent(id) {
    const url = "http://localhost:3000/students";
    let response = await fetch(url + "/" + id, {
      method: "delete",
    });
    response = await response.json();
    if (response) {
      toast.success("Student Deleted Successfully");
    }
  }

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh", padding: "20px" }}>
      <Header />

      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#333",
          fontWeight: "600",
        }}
      >
        📚 Student List
      </h1>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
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
            <tr style={{ backgroundColor: "#2c3e50", color: "white" }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Course</th>
              <th style={thStyle}>Marks</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Edit</th>
              <th style={thStyle}>Delete</th>
            </tr>
          </thead>

          <tbody>
            {SortData &&
              SortData.map((item, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "white",
                  }}
                >
                  <td style={tdStyle}>{item.name}</td>
                  <td style={tdStyle}>{item.course}</td>
                  <td style={tdStyle}>{item.marks}</td>
                  <td style={tdStyle}>{item.email}</td>

                  <td style={tdStyle}>
                    <Link
                      to={"/DashBoard/StudentList/Edit/" + item.id}
                      style={{
                        textDecoration: "none",
                        background: "#3498db",
                        color: "white",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        fontSize: "14px",
                      }}
                    >
                      Edit
                    </Link>
                  </td>

                  <td style={tdStyle}>
                    <button
                      onClick={() => ConfirmDeleteStudent(item.id)}
                      style={{
                        background: "#e74c3c",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
       <div style={{ textAlign: "center", marginTop: "25px" }}>
        <Link to="/DashBoard" style={dashboardBtn}>
          ← Go To Dashboard
        </Link>
      </div>
    </div>
  );
};
const dashboardBtn = {
  textDecoration: "none",
  background: "#2c3e50",
  color: "white",
  padding: "8px 18px",
  borderRadius: "8px",
  fontWeight: "500",
};
const thStyle = {
  padding: "12px",
  fontWeight: "500",
};

const tdStyle = {
  padding: "10px",
};

export default StudentList;