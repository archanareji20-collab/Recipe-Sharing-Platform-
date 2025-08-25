import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Pages / Components
import Authorization from "./Components/Authorization";
import Homepage from "./Components/Homepage";
import Protected from "./Components/Protected";
import Recipe from "./Components/Recipe";
import Category from "./Components/Category";
import Navbar from "./Components/Navbar";
import Createrecipe from "./Components/Createrecipe";
import Admindash from "./Components/Admindash";
import ManageUsers from "./Components/ManageUsers";
import ManageRecipes from "./Components/ManageRecipes"; // ✅ import ManageRecipes

function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    if (storedToken) setToken(storedToken);
    if (storedRole) setRole(storedRole);
  }, []);

  const ProtectedRoute = ({ children }) => (token ? children : <Navigate to="/login" replace />);
  const AdminRoute = ({ children }) => (token && role === "admin" ? children : <Navigate to="/login" replace />);

  return (
    <Router>
      <Navbar token={token} setToken={setToken} />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Authorization setToken={setToken} setRole={setRole} />} />

        <Route
          path="/protected"
          element={<ProtectedRoute><Protected token={token} /></ProtectedRoute>}
        />
        <Route
          path="/createrecipe"
          element={<ProtectedRoute><Createrecipe token={token} /></ProtectedRoute>}
        />
        <Route path="/recipe/:recipeId" element={<Recipe />} />
        <Route path="/category/:name" element={<Category />} />

        {/* Admin routes */}
        <Route path="/admindash" element={<AdminRoute><Admindash /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />
        <Route path="/admin/recipes" element={<AdminRoute><ManageRecipes /></AdminRoute>} /> {/* ✅ Manage Recipes */}
        <Route path="/admin/recipes" element={<AdminRoute><ManageRecipes /></AdminRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
        import ManageRecipes from "./Components/ManageRecipes";



      </Routes>
    </Router>
  );
}

export default App;
