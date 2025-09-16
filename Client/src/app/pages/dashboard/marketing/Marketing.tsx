import React, { useState } from "react";
import "../components/styles.css";
import { ListDashboard } from "./components/ListDashboard";
import { useSidebar } from "../../../routes/SidebarContext";

export const Marketing = () => {
  const [, setTotalClients] = useState(0);
  const [, setTotalRealizados] = useState(0);
  const { isOpen } = useSidebar(); 

  return (
    <div className="bg-dash">
      <div className={`itens-dash ${isOpen ? "open" : ""}`}>
        <ListDashboard
          setTotalClients={setTotalClients}
          setTotalRealizados={setTotalRealizados}
        />
      </div>
    </div>
  );
};
