import React from "react";
import { Link } from "react-router-dom";
import { Client } from "../../../../global/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faMoneyCheckDollar,
  faRectangleList,
} from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "react-tooltip";
import { formatCNPJ, formatCPF } from "../../../../global/utils/formatters";

interface Props {
  clients: Client[];
  selectedItems: Set<string>;
  onToggleSelect: (id: string) => void;
}

export const Table: React.FC<Props> = ({
  clients,
}) => (
  <table className="table">
    <thead>
      <tr>
        <th></th>
        <th>CNPJ/CPF</th>
        <th>Nome</th>
        <th>Email</th>
        <th>Operador</th>
        <th>Monitor</th>
        <th>Encaminhamento</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {clients.map((client) => (
        <tr key={client.id}>
          <td></td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.cnpj
              ? formatCNPJ(client.cnpj)
              : client.cpf
              ? formatCPF(client.cpf)
              : ""}
          </td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.responsavel}
          </td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.email1}
          </td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.operador.replace(/\./g, " ")}
          </td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.nomeMonitor}
          </td>
          <td
            className={`${client.monitoriaConcluidaYes ? "concluida" : ""} ${
              client.observacaoYes ? "analise" : ""
            }`}
          >
            {client.dataHorario}
          </td>
          <td className="icon-container">
            <Link
              to={`/contrato/${client.id}`}
              data-tooltip-id="tooltip-view"
              data-tooltip-content="Visualizar contrato"
            >
              <Tooltip
                id="tooltip-view"
                place="top"
                className="custom-tooltip"
              />
              <FontAwesomeIcon
                icon={faEye}
                className="icon-spacing text-dark"
              />
            </Link>
            <Link
              to={`/editcontrato/${client.id}`}
              data-tooltip-id="tooltip-edit"
              data-tooltip-content="Editar contrato"
            >
              <Tooltip
                id="tooltip-edit"
                place="top"
                className="custom-tooltip"
              />

              <FontAwesomeIcon
                icon={faEdit}
                className="icon-spacing text-dark"
              />
            </Link>
            <Link
              to={`/fichamonitoria/${client.id}`}
              data-tooltip-id="tooltip-monitor"
              data-tooltip-content="Ficha de monitoria"
            >
              <Tooltip
                id="tooltip-monitor"
                place="top"
                className="custom-tooltip"
              />
              <FontAwesomeIcon
                icon={faRectangleList}
                className="icon-spacing text-dark"
              />
            </Link>
            {client.equipeSupervisor === "equipe_frank" ||
              (client.equipeSupervisor === "equipe_rodrigo" && (
                <>
                  {" "}
                  <Link
                    to={`/fichaboleto/${client.id}`}
                    data-tooltip-id="tooltip-boleto"
                    data-tooltip-content="Ver ficha de boleto"
                  >
                    <FontAwesomeIcon
                      icon={faMoneyCheckDollar}
                      className="icon-spacing text-dark"
                    />
                    <Tooltip
                      id="tooltip-boleto"
                      place="top"
                      className="custom-tooltip"
                    />
                  </Link>
                </>
              ))}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
