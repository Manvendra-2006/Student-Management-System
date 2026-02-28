import React, { useContext, useState } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Edit = () => {
  const data = useContext(AuthContext);
  const { id } = useParams();
  const Data = data.find((item) => item.id === id);

  const [name, setname] = useState(Data.name);
  const [marks, setmarks] = useState(Data.marks);
  const [email, setemail] = useState(Data.email);
  const [course, setcourse] = useState(Data.course);

  async function editData(event) {
    event.preventDefault();
    const url = "http://localhost:3000/students";
    let response = await fetch(url + "/" + id, {
      method: "PUT",
      body: JSON.stringify({ name, marks, email, course }),
    });
    response = await response.json();
    if (response) {
      toast.success("Student Updated Successfully");
    }
  }

  return (
    <div
      style={{
        background: "#f4f6f9",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          width: "400px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#2c3e50",
          }}
        >
          ✏ Edit Student
        </h2>

        <form onSubmit={editData} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          
          <label style={labelStyle}>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Marks</label>
          <input
            type="text"
            placeholder="Enter marks"
            value={marks}
            onChange={(e) => setmarks(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Course</label>
          <select
            value={course}
            onChange={(e) => setcourse(e.target.value)}
            style={inputStyle}
          >
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
            <option value="BBA">BBA</option>
            <option value="BTech">BTech</option>
            <option value="MTech">MTech</option>
          </select>

          <label style={labelStyle}>Email</label>
          <input
            type="text"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "10px",
              background: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Update Student
          </button>
        </form>

        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <Link
            to="/DashBoard/StudentList"
            style={{
              textDecoration: "none",
              color: "#555",
              fontSize: "14px",
            }}
          >
            ← Back to Student List
          </Link>
        </div>
      </div>
    </div>
  );
};

const labelStyle = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#333",
};

const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

export default Edit;