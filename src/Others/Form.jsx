import React, { useContext, useState } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
const Form = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [course, setcourses] = useState("");
  const [marks, setmarks] = useState("");

  const authData = useContext(AuthContext);

  async function handleSubmit(event) {
    event.preventDefault();
    const url = "http://localhost:3000/students";
    const Data = authData.find((item) => item.name === name);

    if (
      Data &&
      name == Data.name &&
      course == Data.course &&
      email == Data.email &&
      marks == Data.marks
    ) {
      toast.error("Student Already Exists");
    } else {
      let response = await fetch(url, {
        method: "POST",
        body: JSON.stringify({ email, name, course, marks }),
      });
      response = await response.json();
      toast.success("Student Added Successfully");
    }

    setcourses("");
    setemail("");
    setname("");
    setmarks("");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection:"column"
      }}
    >
      <div
        style={{
          width: "420px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#2c3e50",
          }}
        >
          ➕ Add Student
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <label style={labelStyle}>Name</label>
          <input
            required
            value={name}
            onChange={(e) => setname(e.target.value)}
            type="text"
            placeholder="Enter Name"
            style={inputStyle}
          />

          <label style={labelStyle}>Email</label>
          <input
            required
            value={email}
            onChange={(e) => setemail(e.target.value)}
            type="email"
            placeholder="Enter Email"
            style={inputStyle}
          />

          <label style={labelStyle}>Course</label>
          <select
            required
            value={course}
            onChange={(e) => setcourses(e.target.value)}
            style={inputStyle}
          >
            <option value=""></option>
            <option value="BCA">BCA</option>
            <option value="B.Tech">B.Tech</option>
            <option value="M.Tech">M.Tech</option>
            <option value="BBA">BBA</option>
            <option value="BSC">BSC</option>
          </select>

          <label style={labelStyle}>Marks</label>
          <input
            required
            value={marks}
            onChange={(e) => setmarks(e.target.value)}
            type="text"
            placeholder="Enter Marks"
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "10px",
              background: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
              fontSize: "15px",
            }}
          >
            Add Student
          </button>
        </form>
      </div>
       <div style={{ textAlign: "center", marginTop: "25px" }}>
        <Link to="/DashBoard" style={dashboardBtn}>
          ← Go To Dashboard
        </Link>
        </div>
    </div>
  );
};

const labelStyle = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#333",
};

const dashboardBtn = {
  textDecoration: "none",
  background: "#2c3e50",
  color: "white",
  padding: "8px 18px",
  borderRadius: "8px",
  fontWeight: "500",
};
const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

export default Form;