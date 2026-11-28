import { useEffect, useState } from "react";
import { Plus, MoreHorizontal, ArrowRight } from "lucide-react";
import api from "../services/api";
import Modal from "../components/Modal";

const stages=["New","Contacted","Qualified","Proposal Sent","Won","Lost"];

export default function Pipeline(){
 const [leads,setLeads]=useState([]),[selected,setSelected]=useState(null);
 const load=()=>api.get("/leads").then(r=>setLeads(r.data));useEffect(()=>{load()},[]);
 async function move(lead,status){await api.put(`/leads/${lead._id}`,{status});load()}
 return <div className="page"><div className="page-heading"><div><span className="eyebrow">SALES FLOW</span><h1>Sales Pipeline</h1><p>Visualize every opportunity from first contact to closed deal.</p></div><button className="outline-button" onClick={()=>window.location.href="/leads"}><Plus size={17}/> Add opportunity</button></div>
 <div className="pipeline-summary">{stages.map(s=><div key={s}><span>{s}</span><strong>{leads.filter(l=>l.status===s).length}</strong></div>)}</div>
 <div className="kanban">{stages.map(stage=><section className="kanban-column" key={stage}><div className="kanban-head"><div><h3>{stage}</h3><span>{leads.filter(l=>l.status===stage).length} leads</span></div><MoreHorizontal size={18}/></div><div className="kanban-cards">{leads.filter(l=>l.status===stage).map(l=><div className="lead-card" key={l._id} onClick={()=>setSelected(l)}><div className="lead-card-top"><span className={`status-dot ${stage.toLowerCase().replaceAll(" ","-")}`}/><span>{l.source}</span></div><h4>{l.name}</h4><p>{l.company||"No company"}</p><div className="lead-card-bottom"><strong>₹{Number(l.value||0).toLocaleString()}</strong><div className="avatar tiny">{l.name[0]}</div></div></div>)}</div></section>)}</div>
 {selected&&<Modal title={selected.name} onClose={()=>setSelected(null)}><div className="detail-card"><div className="detail-line"><span>Company</span><strong>{selected.company||"—"}</strong></div><div className="detail-line"><span>Deal value</span><strong>₹{Number(selected.value||0).toLocaleString()}</strong></div><div className="detail-line"><span>Assigned to</span><strong>{selected.assignedTo?.name||"—"}</strong></div><div className="detail-line"><span>Status</span><strong>{selected.status}</strong></div></div><div className="move-title">Move to stage</div><div className="stage-buttons">{stages.filter(s=>s!==selected.status).map(s=><button key={s} className="outline-button" onClick={()=>{move(selected,s);setSelected(null)}}>{s}<ArrowRight size={14}/></button>)}</div></Modal>}
 </div>
}
