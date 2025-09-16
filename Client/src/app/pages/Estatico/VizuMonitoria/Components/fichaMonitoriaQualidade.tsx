import React from "react";
import { Client } from "../../../../global/types";

interface FichaMonitoriaQualidadeProps {
  form: Client;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const questions = [
  {
    label: "Se apresenta com nome ou sobrenome?",
    yesId: "nameInfoYes",
    noId: "nameInfoNo",
    yesChecked: (form: Client) => form.nameInfoYes,
    noChecked: (form: Client) => form.nameInfoNo,
  },
  {
    label: "Informa que somos do Grupo Maps?",
    yesId: "mapsInfoYes",
    noId: "mapsInfoNo",
    yesChecked: (form: Client) => form.mapsInfoYes,
    noChecked: (form: Client) => form.mapsInfoNo,
  },
  {
    label: "Confirma com o cliente o endereço, e-mail e telefones para contato?",
    yesId: "infosYes",
    noId: "infosNo",
    yesChecked: (form: Client) => form.infosYes,
    noChecked: (form: Client) => form.infosNo,
  },
  {
    label: "Informa as opções para pagamento?",
    yesId: "optionsBuyYes",
    noId: "optionsBuyNo",
    yesChecked: (form: Client) => form.optionsBuyYes,
    noChecked: (form: Client) => form.optionsBuyNo,
  },
  {
    label: "Tem a confirmação do cliente?",
    yesId: "confirmacaoYes",
    noId: "confirmacaoNo",
    yesChecked: (form: Client) => form.confirmacaoYes,
    noChecked: (form: Client) => form.confirmacaoNo,
  },
  {
    label: "Solicita nome e sobrenome do autorizante?",
    yesId: "nomeAutorizanteYes",
    noId: "nomeAutorizanteNo",
    yesChecked: (form: Client) => form.nomeAutorizanteYes,
    noChecked: (form: Client) => form.nomeAutorizanteNo,
  },
];

export const FichaMonitoriaQualidade: React.FC<FichaMonitoriaQualidadeProps> = ({
  form,
  handleInputChange,
}) => {
  return (
    <>
      <h2 className="text-center">De Olho na Qualidade</h2>
      <div className="row monitoria">
        {questions.map(({ label, yesId, noId, yesChecked, noChecked }) => (
          <div className="col-md-5 box-quest" key={yesId}>
            <label>{label}</label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id={yesId}
                name={yesId}
                checked={yesChecked(form)}
                onChange={handleInputChange}
                readOnly
                disabled
              />
              <label className="form-check-label" htmlFor={yesId}>Sim</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id={noId}
                name={noId}
                checked={noChecked(form)}
                onChange={handleInputChange}
                readOnly
                disabled
              />
              <label className="form-check-label" htmlFor={noId}>Não</label>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
