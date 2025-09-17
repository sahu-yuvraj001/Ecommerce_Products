import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './components/Login';
import Logout from './components/Logout';
import Carousel from "./components/Carousel";
import SignUp from "./components/SignUp";
import Footer from "./components/Footer";
import Products from "./components/Products";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Carousel/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/products" element={
          <ProtectedRoute>
            <Products/>
          </ProtectedRoute>
        }/>
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
