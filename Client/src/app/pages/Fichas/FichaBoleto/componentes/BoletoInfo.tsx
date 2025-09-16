import React from "react";

interface BoletoInfoProps {
  clientData: any;
  generateBoletos: (url: string, isCpf: boolean, parcelas: number) => void;
  generating: boolean;
}

export const BoletoInfo: React.FC<BoletoInfoProps> = ({
  clientData,
  generateBoletos,
  generating,
}) => {
  const parcelas = clientData.parcelas || 1;

  return (
    <>
      <div className="row align-center justify-content-center text-center text-white">
        <div className="text-cpf">
          <p>
            <b>O cliente possui o CPF:</b> {clientData.cpf || "Não informado"}
          </p>
        </div>
        <div className="text-cnpj">
          <p>
            <b>O cliente possui o CNPJ:</b> {clientData.cnpj || "Não informado"}
          </p>
        </div>
      </div>

      <div className="d-flex gap-5 justify-content-center">
        {["CPF", "CNPJ"].map((type, idx) => (
          <div
            key={type}
            className="flex-column justify-content-center d-flex align-items-center gap-3 box-boleto"
          >
            <h2 className="text-center">
              Clique no botão abaixo para gerar os boletos com {type}.
            </h2>
            <button
              className="btn btn-primary"
              onClick={() =>
                generateBoletos(
                  `http://localhost:5000/generate-boleto-${type.toLowerCase()}`,
                  idx === 0,
                  parcelas
                )
              }
              disabled={generating}
            >
              {generating
                ? `Gerando Boletos...`
                : `Gerar Boletos com ${type}`}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};
