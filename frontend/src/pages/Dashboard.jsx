import { useEffect, useMemo, useState } from "react";
import { Users, Target, CheckSquare, Trophy, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import api from "../services/api";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";

const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Dashboard(){
 const [data,setData]=useState(null);
 const [error,setError]=useState("");
 useEffect(()=>{api.get("/dashboard").then(r=>setData(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load dashboard"));},[]);
 const chart=useMemo(()=>months.map((m,i)=>({month:m,value:data?.salesOverview?.find(x=>x._id===i+1)?.value||0})),[data]);
 const pipeline=data?.pipeline||[];
 if(error) return <div className="page"><div className="form-error">{error}</div></div>;
 if(!data) return <div className="page"><div className="loading">Loading dashboard…</div></div>;
 return <div className="page">
   <div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Good morning, {data ? "welcome back" : ""}</h1><p>Here’s what’s happening across your sales workspace today.</p></div><button className="outline-button"><ArrowUpRight size={17}/> Export report</button></div>
   <div className="stats-grid">
    <StatCard icon={Users} label="Total Customers" value={data.stats.totalCustomers} detail="Across all accounts" tone="blue"/>
    <StatCard icon={Target} label="Active Leads" value={data.stats.activeLeads} detail="Needs follow-up" tone="purple"/>
    <StatCard icon={CheckSquare} label="Pending Tasks" value={data.stats.pendingTasks} detail="Open activities" tone="orange"/>
    <StatCard icon={Trophy} label="Closed Deals" value={data.stats.closedDeals} detail="Won opportunities" tone="green"/>
   </div>
   <div className="dashboard-grid">
    <section className="card chart-card"><div className="card-heading"><div><h3>Sales overview</h3><span>Won deal value over the year</span></div><button className="icon-button"><MoreHorizontal/></button></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip formatter={(v)=>[`₹${Number(v).toLocaleString()}`,"Sales"]}/><Area type="monotone" dataKey="value" strokeWidth={2.5} fillOpacity={0.12}/></AreaChart></ResponsiveContainer></div></section>
    <section className="card"><div className="card-heading"><div><h3>Pipeline</h3><span>Current opportunity stages</span></div></div><div className="pipeline-bars">{["New","Contacted","Qualified","Proposal Sent","Won","Lost"].map(s=>{const x=pipeline.find(p=>p._id===s);return <div className="pipeline-row" key={s}><div><span>{s}</span><strong>{x?.count||0}</strong></div><div className="bar-track"><div className="bar-fill" style={{width:`${Math.min(100,(x?.count||0)*18+4)}%`}}/></div></div>})}</div></section>
   </div>
   <div className="dashboard-grid bottom">
    <section className="card"><div className="card-heading"><div><h3>Recent leads</h3><span>Latest opportunities added</span></div></div>{data.leads.length?<div className="compact-list">{data.leads.map(l=><div className="compact-row" key={l._id}><div className="avatar soft">{l.name[0]}</div><div className="row-main"><strong>{l.name}</strong><span>{l.company}</span></div><span className={`status-badge ${l.status.toLowerCase().replaceAll(" ","-")}`}>{l.status}</span><strong className="money">₹{Number(l.value).toLocaleString()}</strong></div>)}</div>:<EmptyState title="No leads" />}</section>
    <section className="card"><div className="card-heading"><div><h3>Upcoming tasks</h3><span>Next activities to complete</span></div></div>{data.tasks.length?<div className="task-list">{data.tasks.map(t=><div className="task-row" key={t._id}><div className={`priority-dot ${t.priority.toLowerCase()}`}/><div className="row-main"><strong>{t.title}</strong><span>{t.assignedTo?.name||"Unassigned"} · {t.dueDate?new Date(t.dueDate).toLocaleDateString():"No due date"}</span></div><span className="task-status">{t.status}</span></div>)}</div>:<EmptyState title="No pending tasks" />}</section>
   </div>
 </div>;
}
