import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const Header = ({ setuser }) => {
  const navigate = useNavigate();

  function LogOut() {
    setuser("");
    navigate("/login");
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 40px",
          background: "#2c3e50",
          color: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* Left Section */}
        <div>
          <p style={{ margin: "0", fontSize: "13px", opacity: "0.8" }}>
            Welcome,
          </p>
          <p style={{ margin: "0", fontSize: "18px", fontWeight: "600" }}>
            Admin 👋
          </p>
        </div>

        {/* Middle Navigation */}
        <div style={{ display: "flex", gap: "25px" }}>
          <Link to="/DashBoard/AddStudent" style={linkStyle}>
            Add Student
          </Link>

          <Link to="/DashBoard/StudentList" style={linkStyle}>
            Student List
          </Link>
        </div>

        {/* Right Section */}
        <button
          onClick={LogOut}
          style={{
            background: "#e74c3c",
            border: "none",
            padding: "8px 15px",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Log Out
        </button>
      </div>

      <Outlet />
    </>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "white",
  fontWeight: "500",
  fontSize: "15px",
};

export default Header;