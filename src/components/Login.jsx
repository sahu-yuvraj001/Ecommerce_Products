import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setpassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("userinfo"));
    if (username == storedUser.username && password == storedUser.password) {
      toast.success("Login Success !");
      setTimeout(() => {
        window.location.href = "/products";
      }, 800);
    } else {
      toast.error("invalid user");
    }
  };
  return (
    <div className="flex  justify-center items-center w-100 h-100 ml-150 mt-10 border-2 border-gray-300 bg-purple-300">
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Username"
            className="inputStyle"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Enter Password"
            className="inputStyle"
            onChange={(e) => setpassword(e.target.value)}
          />
        </div>
        
        <div>
          <button type="submit" className="buttonStyle mt-5">
            Submit
          </button>
        </div>
        
      </form>
      <ToastContainer
        position="top-right" // where toast appears
        autoClose={3000} // close after 3s
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
}

export default Login;
