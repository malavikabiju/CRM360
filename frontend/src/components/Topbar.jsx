import { Bell, Menu, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get("/notifications").then(({ data }) => setCount(data.filter(n => !n.read).length)).catch(() => {});
  }, []);

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu}><Menu size={21} /></button>
      <div className="top-search"><Search size={17} /><input placeholder="Search your workspace..." /></div>
      <div className="top-actions">
        <Link className="notification-button" to="/notifications"><Bell size={20} />{count > 0 && <span>{count}</span>}</Link>
        <div className="top-profile">
          <div className="avatar small">{user?.name?.slice(0,1).toUpperCase()}</div>
          <div className="top-profile-info"><strong>{user?.name}</strong><span>{user?.role}</span></div>
        </div>
      </div>
    </header>
  );
}
