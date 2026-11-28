import { X } from "lucide-react";

export default function Modal({ title, children, onClose, width = "620px" }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" style={{ maxWidth: width }} onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header"><h2>{title}</h2><button className="icon-button" onClick={onClose}><X size={20}/></button></div>
        {children}
      </div>
    </div>
  );
}
