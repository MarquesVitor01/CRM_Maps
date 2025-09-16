import React from "react";

interface BoletoActionsProps {
  showRecorrencia: boolean;
  clientData: any;
  generating: boolean;
  generateBoletos: (url: string, isCpf: boolean, parcelas: number) => void;
  setShowRecorrencia: (show: boolean) => void;
}

export const BoletoActions: React.FC<BoletoActionsProps> = ({
  showRecorrencia,
  clientData,
  generating,
  generateBoletos,
  setShowRecorrencia,
}) => {
  const parcelas = 11; 

  if (clientData.contrato !== "Recorencia") return null;

  return (
    <div className="flex-column justify-content-center d-flex align-items-center gap-3 box-boleto">
      {!showRecorrencia && (
        <button
          className="btn btn-danger"
          onClick={() => setShowRecorrencia(true)}
        >
          Disponibilizar Boletos Recorrentes
        </button>
      )}

      {showRecorrencia && (
        <>
          <h2 className="text-center">
            Clique no botão abaixo para gerar os boletos recorrentes.
          </h2>
          <button
            className="btn btn-primary"
            onClick={() =>
              generateBoletos(
                `http://localhost:5000/generate-boleto-${
                  clientData.cpf ? "cpf" : "cnpj"
                }`,
                !!clientData.cpf,
                parcelas
              )
            }
            disabled={generating}
          >
            {generating
              ? "Gerando Boletos Recorrentes..."
              : "Gerar Boletos Recorrentes"}
          </button>
        </>
      )}
    </div>
  );
};
