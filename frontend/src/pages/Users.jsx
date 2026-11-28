import { useEffect, useState } from "react";
import { ShieldCheck, Pencil } from "lucide-react";
import api from "../services/api";
import Modal from "../components/Modal";
import Toast from "../components/Toast";

export default function Users(){
 const [items,setItems]=useState([]),[selected,setSelected]=useState(null),[form,setForm]=useState({name:"",role:"Sales Executive",phone:""}),[toast,setToast]=useState("");
 const load=()=>api.get("/users").then(r=>setItems(r.data));useEffect(()=>{load()},[]);
 function open(u){setSelected(u);setForm({name:u.name,role:u.role,phone:u.phone||""})}
 async function save(e){e.preventDefault();try{await api.put(`/users/${selected._id}`,form);setSelected(null);load();setToast("User updated")}catch(e){setToast(e.response?.data?.message||"Update failed")}}
 return <div className="page"><div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Team & Roles</h1><p>Manage CRM users and role-based permissions.</p></div></div><div className="card table-card"><div className="table-scroll"><table><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Phone</th><th></th></tr></thead><tbody>{items.map(u=><tr key={u._id}><td><div className="person-cell"><div className="avatar soft">{u.name[0]}</div><div><strong>{u.name}</strong><span>Joined {new Date(u.createdAt).toLocaleDateString()}</span></div></div></td><td>{u.email}</td><td><span className="role-pill"><ShieldCheck size={13}/>{u.role}</span></td><td>{u.phone||"—"}</td><td><button className="icon-button" onClick={()=>open(u)}><Pencil size={16}/></button></td></tr>)}</tbody></table></div></div>{selected&&<Modal title="Edit user" onClose={()=>setSelected(null)}><form className="modal-form" onSubmit={save}><label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Role<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Admin</option><option>Sales Manager</option><option>Sales Executive</option></select></label><div className="modal-actions"><button type="button" className="outline-button" onClick={()=>setSelected(null)}>Cancel</button><button className="primary-button">Save changes</button></div></form></Modal>}<Toast message={toast} onClose={()=>setToast("")}/></div>
}
