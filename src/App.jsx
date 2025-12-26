import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetailPage from "./pages/CourseDetailPage";
import Cart from "./pages/CartPage";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import "./App.css"
function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  return (
    <div>
    
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses isLoggedIn={isLoggedIn} />} />
        <Route path="/courses/:id" element={<CourseDetailPage isLoggedIn={isLoggedIn}/>} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;