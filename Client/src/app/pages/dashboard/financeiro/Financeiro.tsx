import React from "react";
import "../components/styles.css";
import { ListDashboard } from "./components/ListDashboard";
import { useSidebar } from "../../../routes/SidebarContext";

export const Financeiro = () => {
    const { isOpen } = useSidebar(); 
  
  return (
    <div className="bg-dash">
      <div className={`itens-dash ${isOpen ? "open" : ""}`}>
        <ListDashboard />
      </div>
    </div>
  );
};
