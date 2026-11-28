import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Leads from "./pages/Leads";
import Pipeline from "./pages/Pipeline";
import Tasks from "./pages/Tasks";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Users from "./pages/Users";
import Login from "./pages/Login";
import Register from "./pages/Register";

function PrivateLayout() {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading CRM360…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Layout />;
}

function AdminRoute({ children }) {
  const { user } = useAuth();
  return user?.role === "Admin" ? children : <Navigate to="/" replace />;
}

export default function App() {
 return <Routes>
   <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
   <Route element={<PrivateLayout/>}>
     <Route path="/" element={<Dashboard/>}/><Route path="/customers" element={<Customers/>}/><Route path="/leads" element={<Leads/>}/><Route path="/pipeline" element={<Pipeline/>}/><Route path="/tasks" element={<Tasks/>}/><Route path="/notifications" element={<Notifications/>}/><Route path="/profile" element={<Profile/>}/><Route path="/users" element={<AdminRoute><Users/></AdminRoute>}/>
   </Route>
   <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
