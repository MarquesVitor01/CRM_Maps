import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeftLong } from "@fortawesome/free-solid-svg-icons";
import { ToastContainer } from "react-toastify";
import { useBoleto } from "../../../global/hooks/useBoleto";
import { BoletoCard } from "./componentes/BoletoCard";
import { BoletoActions } from "./componentes/BoletoActions";
import { BoletoInfo } from "./componentes/BoletoInfo";
import "./Styles/FichaBoleto.css"

export const FichaBoleto: React.FC = () => {
  const { clientData, boletoDataList, loading, generatingBoleto, generateBoletos } = useBoleto();
  const [showRecorrencia, setShowRecorrencia] = useState(false);

  const fetchBoletoDetails = async (chargeId: string) => {
    try {
      const response = await fetch(
        `http://localhost:5000/v1/charge/${chargeId}?account=${clientData?.account}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer <ACCESS_TOKEN>`,
          },
        }
      );
      if (!response.ok) throw new Error("Erro ao buscar detalhes do boleto");
      const data = await response.json();
      console.log("Detalhes do boleto:", data);
    } catch (error: any) {
      console.error(error.message);
    }
  };

  if (loading) return <p>Carregando...</p>;

  if (!clientData) return null;

  return (
    <div className="ficha-boleto">
        <button className="btn btn-danger" onClick={() => window.history.back()}>
          <FontAwesomeIcon icon={faLeftLong} />
        </button>

        {boletoDataList.length === 0 ? (
          <BoletoInfo
            clientData={clientData}
            generateBoletos={generateBoletos}
            generating={generatingBoleto}
          />
        ) : (
          <>
            <BoletoActions
              clientData={clientData}
              generateBoletos={generateBoletos}
              generating={generatingBoleto}
              showRecorrencia={showRecorrencia}
              setShowRecorrencia={setShowRecorrencia}
            />

            <BoletoCard
              boletoDataList={boletoDataList}
              fetchBoletoDetails={fetchBoletoDetails}
            />
          </>
        )}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};
