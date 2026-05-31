import { useState } from "react";

export const Collapse = ({ className, title, content }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={className} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", marginBottom: "10px" }}>
     
      <h2 onClick={() => setOpen(!open)} style={{ cursor: "pointer", margin: 0 }}>
        {title} {open ? "🔼" : "🔽"}
      </h2>
      
      {open && <div onClick={(e) => e.stopPropagation()} style={{ marginTop: "15px" }}>{content}</div>}
    </div>
  );
};
