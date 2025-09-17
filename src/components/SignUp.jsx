import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ToastContainer } from "react-toastify";
import {toast} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function SignUp() {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const [userError, setusererror] = useState("Please Enter username");
  const [emailerror, setEmailerror] = useState("Invalid email");
  const [passworderror, setPasswordError] = useState("Please Enter Password");
  const [confirmpassworderror, setConfirmpasswordError] = useState(
    "confirm password not matching"
  );

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUserName(value);
    if (value.trim() == "") {
      setusererror("Please enter Username");
    } else {
      setusererror("");
    }
  };
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!value || !value.includes("@")) {
      setEmailerror("Invalid email");
    } else {
      setEmailerror("");
    }
  };
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setpassword(value);
    if (value.trim() == "") {
      setPasswordError("Enter password");
    } else {
      setPasswordError("");
    }
  };
  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    if (value === "") {
      setConfirmpasswordError("Enter confirmpassword");
    } else if (value !== password) {
      setConfirmpasswordError("confirm password not match");
    } else {
      setConfirmpasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !username.trim() ||
      !email.trim().includes("@") ||
      !password.trim() ||
      !confirmpassword.trim() ||
      password !== confirmpassword
    ) {
      toast.error("Please Fill All Fields ⚠️")
    } else {
     

      localStorage.setItem("userinfo",JSON.stringify({"username":username,"email":email,"password":password}))
      
      setUserName("");
      setEmail("");
      setpassword("");
      setConfirmPassword("");
      toast.success("Form Submitted Successfully 🎉")
      setTimeout(() => {
        navigate('/login')
      }, 800);
      
    }
  };

  return (
    <div className="flex  justify-center items-center w-100 h-100 ml-150 mt-20  border-2 border-gray-300 bg-orange-300">
      <div >
        <h1 className="text-center text-2xl text-[#443627] font-bold">Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          {" "}
          <input
            placeholder="Enter Username"
            type="text"
            value={username}
            onChange={handleUsernameChange}
            className="inputStyle"
          />
        </div>
        {userError && <span className="text-red-700">{userError}</span>}
        <div>
          {" "}
          <input
            placeholder="Enter Email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            className="inputStyle"
          />
        </div>
        {emailerror && <span className="text-red-700">{emailerror}</span>}
        <div>
          {" "}
          <input
            placeholder="Enter Password"
            type="text"
            value={password}
            onChange={handlePasswordChange}
            className="inputStyle"
          />
        </div>
        {passworderror && <span className="text-red-700">{passworderror}</span>}
        <div>
          {" "}
          <input
            placeholder="Enter Confirm Password"
            type="password"
            value={confirmpassword}
            onChange={handleConfirmPasswordChange}
            className="inputStyle"
          />
        </div>
        {confirmpassworderror && (
          <span className="text-red-700">{confirmpassworderror}</span>
        )}
        <div>
          {" "}
          <button type="submit" className="buttonStyle">
            Submit
          </button>
        </div>
      </form>
      </div>
      <ToastContainer 
        position="top-right"   // where toast appears
        autoClose={3000}       // close after 3s
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
}

export default SignUp;
