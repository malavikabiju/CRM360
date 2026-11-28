import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Target, KanbanSquare, CheckSquare, Bell, UserCircle, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const links = [
    ["/", "Dashboard", LayoutDashboard],
    ["/customers", "Customers", Users],
    ["/leads", "Leads", Target],
    ["/pipeline", "Sales Pipeline", KanbanSquare],
    ["/tasks", "Tasks", CheckSquare],
    ["/notifications", "Notifications", Bell],
    ["/profile", "Profile", UserCircle]
  ];

  if (user?.role === "Admin") links.push(["/users", "Team & Roles", ShieldCheck]);

  return (
    <>
      {open && <div className="mobile-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <Logo />
        <nav className="nav-list">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-user">
            <div className="avatar">{user?.name?.slice(0, 1).toUpperCase()}</div>
            <div className="mini-user-text">
              <strong>{user?.name}</strong>
              <span>{user?.role}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
