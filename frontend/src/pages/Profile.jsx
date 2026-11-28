import { useState } from "react";
import { LogOut, Save, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/Toast";

export default function Profile(){
 const {user,updateProfile,logout}=useAuth();const [form,setForm]=useState({name:user?.name||"",phone:user?.phone||""});const [toast,setToast]=useState("");
 async function save(e){e.preventDefault();try{await updateProfile(form);setToast("Profile updated")}catch(e){setToast(e.response?.data?.message||"Update failed")}}
 return <div className="page"><div className="page-heading"><div><span className="eyebrow">ACCOUNT</span><h1>Profile</h1><p>Manage your personal CRM360 profile.</p></div><button className="outline-button danger-text" onClick={logout}><LogOut size={17}/> Sign out</button></div>
 <div className="profile-grid"><section className="card profile-card"><div className="profile-avatar">{user?.name?.slice(0,1).toUpperCase()}</div><h2>{user?.name}</h2><span className="role-pill">{user?.role}</span><p>{user?.email}</p></section><section className="card profile-form"><div className="card-heading"><div><h3>Personal information</h3><span>Changes are saved to your account.</span></div></div><form onSubmit={save}><label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input value={user?.email||""} disabled/></label><label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Role<input value={user?.role||""} disabled/></label><button className="primary-button"><Save size={17}/> Save changes</button></form></section></div><Toast message={toast} onClose={()=>setToast("")}/></div>
}
