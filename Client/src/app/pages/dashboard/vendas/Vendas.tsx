import { useState } from "react";
import "../components/styles.css";
import { ListDashboard } from "./components/ListDashboard";
import { useSidebar } from "../../../routes/SidebarContext";

export const Vendas = () => {
  const [, setTotalVendas] = useState(0);
  const { isOpen } = useSidebar(); 
  return (
    <div className="bg-dash">
      <div className={`itens-dash ${isOpen ? "open" : ""}`}>
        <ListDashboard setTotalVendas={setTotalVendas} />
      </div>
    </div>
  );
};
