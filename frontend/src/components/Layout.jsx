import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  const [menu, setMenu] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="main-area">
        <Topbar onMenu={() => setMenu(true)} />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
