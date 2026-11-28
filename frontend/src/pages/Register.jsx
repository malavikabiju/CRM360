import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form,setForm] = useState({name:"",email:"",password:"",role:"Sales Executive",phone:""});
  const [error,setError]=useState("");
  async function submit(e){e.preventDefault();setError("");try{await register(form);navigate("/");}catch(err){setError(err.response?.data?.message||"Registration failed");}}
  return <div className="auth-page single-auth"><div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}>
    <Logo/><span className="eyebrow">GET STARTED</span><h2>Create your account</h2><p className="muted">Set up your CRM360 workspace profile.</p>
    {error&&<div className="form-error">{error}</div>}
    <label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label>
    <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></label>
    <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
    <label>Role<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Sales Executive</option><option>Sales Manager</option></select></label>
    <label>Password<input type="password" minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/></label>
    <button className="primary-button full">Create account</button>
    <p className="auth-bottom">Already have an account? <Link to="/login">Sign in</Link></p>
  </form></div></div>;
}
