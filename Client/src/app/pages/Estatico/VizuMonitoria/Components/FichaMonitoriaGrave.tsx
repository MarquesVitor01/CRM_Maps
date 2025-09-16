import React from "react";
import { Client } from "../../../../global/types";


interface ClientProps {
  form: Client;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const questions = [
  {
    label: "Informa que somos da Google?",
    yesId: "googleInfoYes",
    noId: "googleInfoNo",
    yesChecked: (form: Client) => form.googleInfoYes,
    noChecked: (form: Client) => form.googleInfoNo,
  },
  {
    label: "Vendas sem compromisso?",
    yesId: "discountWithoutAuthorizationYes",
    noId: "discountWithoutAuthorizationNo",
    yesChecked: (form: Client) => form.discountWithoutAuthorizationYes,
    noChecked: (form: Client) => form.discountWithoutAuthorizationNo,
  },
  {
    label: "Informa uma data de vencimento e preenche outra na ficha?",
    yesId: "vencimentoYes",
    noId: "vencimentoNo",
    yesChecked: (form: Client) => form.vencimentoYes,
    noChecked: (form: Client) => form.vencimentoNo,
  },
];

export const FichaMonitoriaGrave: React.FC<ClientProps> = ({
  form,
  handleInputChange,
}) => {
  return (
    <>
      <h2 className="text-center">Questões Graves</h2>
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
        
        <div className="col-md-5 box-quest">
          <label>Digite aqui suas observações:</label>
          <textarea
            className="form-control textarea-obs"
            id="observation"
            name="observation"
            cols={4}
            value={form.observation}
            onChange={handleInputChange}
            placeholder="Digite aqui suas observações"
            readOnly
            disabled
          />
        </div>
      </div>
    </>
  );
};
