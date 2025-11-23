import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import EmployeeDashboard from "./components/EmployeeDashboard";
import TeamDashboard from "./components/TeamDashboard";
import LogDashboard from "./components/LogDashboard";
import "./App.css";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>

        {/* Default route → Register page */}
        <Route
          path="/"
          element={!token ? <Register /> : <Navigate to="/dashboard" />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={!token ? <Login /> : <Navigate to="/dashboard" />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={!token ? <Register /> : <Navigate to="/dashboard" />}
        />

        {/* Employee Dashboard (protected) */}
        <Route
          path="/dashboard"
          element={token ? <EmployeeDashboard /> : <Navigate to="/login" />}
        />

        {/* Team Dashboard (protected) */}
        <Route
          path="/team"
          element={token ? <TeamDashboard /> : <Navigate to="/login" />}
        />

        {/* Log Dashboard (protected) */}
        <Route
          path="/logs"
          element={token ? <LogDashboard /> : <Navigate to="/login" />}
        />

        {/* 404 */}
        <Route path="*" element={<h2>404 Not Found</h2>} />

      </Routes>
    </Router>
  );
}

export default App;
