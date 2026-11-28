import { useState } from "react";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "admin@crm360.com", password: "Admin@123" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault(); setError("");
    try { await login(form.email, form.password); navigate("/"); }
    catch (err) { setError(err.response?.data?.message || "Unable to login"); }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-inner">
          <Logo />
          <div className="auth-hero">
            <div className="hero-badge"><ShieldCheck size={16}/> Secure team workspace</div>
            <h1>Turn every customer interaction into growth.</h1>
            <p>Manage customers, leads, tasks and sales activity from one focused workspace.</p>
            <div className="hero-mini-grid"><div><strong>360°</strong><span>customer view</span></div><div><strong>6</strong><span>pipeline stages</span></div><div><strong>3</strong><span>user roles</span></div></div>
          </div>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <div className="mobile-auth-logo"><Logo /></div>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to CRM360</h2>
          <p className="muted">Enter your account details to continue.</p>
          {error && <div className="form-error">{error}</div>}
          <label>Email<input type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})} required /></label>
          <label>Password<div className="password-field"><input type={show ? "text" : "password"} value={form.password} onChange={e => setForm({...form,password:e.target.value})} required /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
          <div className="form-row"><label className="checkbox"><input type="checkbox"/> Remember me</label><span className="linkish">Forgot password?</span></div>
          <button className="primary-button full" type="submit">Sign in <ArrowRight size={17}/></button>
          <p className="auth-bottom">Don't have an account? <Link to="/register">Create account</Link></p>
          <div className="demo-hint"><strong>Demo:</strong> admin@crm360.com / Admin@123</div>
        </form>
      </div>
    </div>
  );
}
