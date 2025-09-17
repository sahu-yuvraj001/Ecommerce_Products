import { useEffect, useState } from "react";
import logo from "./Images/Logo.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Navbar() {
  const [login, setLogin] = useState(false);
  const [username, setUserName] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    let storedData = JSON.parse(localStorage.getItem("userinfo"));

    if (storedData && storedData.username) {
      setUserName(storedData.username);
      setLogin(true);
    }
  }, []);
  const logoutUser = () => {
    localStorage.removeItem("userinfo");
    setUserName("");
    setLogin(false);
    toast.success("Logout Success!");
    setTimeout(() => {
      navigate("/login");
    }, 600);
    
  };

  return (
    <>
      <nav className="navbarStyle">
        <div>
          <Link to="/">
            {" "}
            <img src={logo} />
          </Link>
        </div>
        <div>
          <ul className="ulStyle">
            <li>
              {login ? (
                <button className="logoutbtnStyle" onClick={logoutUser}>Logoout</button>
              ) : (
                <NavLink to="/login" className="nav-links">
                  Login
                </NavLink>
              )}
            </li>
            <li>
              {login ? (
                <span className="nav-links">Welcome {username}</span>
              ) : (
                <NavLink to="/signup" className="nav-links">
                  Sign Up{" "}
                </NavLink>
              )}
            </li>
          </ul>
        </div>
      </nav>
      <ToastContainer
        position="top-right" // where toast appears
        autoClose={3000} // close after 3s
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
}

export default Navbar;
