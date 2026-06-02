import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTask from "./pages/CreateTask";
import NavbarComp from "./components/Navbar";
import EditTask from "./pages/EditTask";
import ViewTask from "./pages/ViewTask";

function App() {
  return (
    <Router>
      <NavbarComp />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreateTask />} />
       <Route path="/edit/:id" element={<EditTask />} />
       <Route path="/task/:id" element={<ViewTask />} />
      </Routes>
    </Router>
  );
}

export default App;