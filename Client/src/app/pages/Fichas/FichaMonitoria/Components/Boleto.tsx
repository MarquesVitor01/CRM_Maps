import React from "react";
import { ToastContainer } from "react-toastify";
import { useBoleto } from "../../../../global/hooks/useBoleto";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileInvoiceDollar } from "@fortawesome/free-solid-svg-icons";

export const Boleto: React.FC = () => {
  const { clientData, generatingBoleto, generateBoletos, boletoDataList, loading } = useBoleto();

  if (loading) return <p>Carregando...</p>;
  if (!clientData) return null;

  const BoletoButton: React.FC<{ url: string; isCpf: boolean }> = ({ url, isCpf }) => (
    <button
      className="btn-boleto-auditoria"
      onClick={() => generateBoletos(url, isCpf, clientData?.parcelas || 1)}
      disabled={generatingBoleto || boletoDataList.length > 0}
    >
      {generatingBoleto ? (
        "Emitindo Boletos..."
      ) : (
        <>
          Emitir Boletos com {isCpf ? "CPF" : "CNPJ"}{" "}
          <FontAwesomeIcon icon={faFileInvoiceDollar} />
        </>
      )}
    </button>
  );

  return (
    <div>
      {boletoDataList.length > 0 ? (
        <p className="text-black fw-bold">✅ Boleto já foi gerado!</p>
      ) : (
        <>
          {clientData.cpf && <BoletoButton url="/generate-boleto-cpf" isCpf />}
          {clientData.cnpj && <BoletoButton url="/generate-boleto-cnpj" isCpf={false} />}
        </>
      )}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};
