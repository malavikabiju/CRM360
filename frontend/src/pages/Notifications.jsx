import { useEffect, useState } from "react";
import { Bell, CheckCheck, Clock3, Target, ListChecks, Settings2 } from "lucide-react";
import api from "../services/api";
import EmptyState from "../components/EmptyState";
import Toast from "../components/Toast";

const icons={task:ListChecks,lead:Target,deadline:Clock3,system:Settings2};

export default function Notifications(){
 const [items,setItems]=useState([]),[toast,setToast]=useState("");
 const load=()=>api.get("/notifications").then(r=>setItems(r.data));useEffect(()=>{load()},[]);
 async function read(id){await api.put(`/notifications/${id}/read`);load()}async function all(){await api.put("/notifications/read-all");load();setToast("All notifications marked as read")}
 return <div className="page"><div className="page-heading"><div><span className="eyebrow">UPDATES</span><h1>Notifications</h1><p>Stay informed about assignments, lead changes and deadlines.</p></div>{items.some(x=>!x.read)&&<button className="outline-button" onClick={all}><CheckCheck size={17}/> Mark all read</button>}</div>
 <div className="card notifications-list">{items.map(n=>{const Icon=icons[n.type]||Bell;return <div className={`notification-row ${n.read?"read":""}`} key={n._id}><div className={`notification-icon ${n.type}`}><Icon size={18}/></div><div className="notification-content"><strong>{n.title}</strong><p>{n.message}</p><span>{new Date(n.createdAt).toLocaleString()}</span></div>{!n.read&&<button className="outline-button small" onClick={()=>read(n._id)}>Mark read</button>}</div>)}{!items.length&&<EmptyState title="You're all caught up" text="New task and lead updates will appear here."/>}</div><Toast message={toast} onClose={()=>setToast("")}/></div>
}
