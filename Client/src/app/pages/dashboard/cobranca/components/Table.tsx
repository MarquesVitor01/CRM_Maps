import React from "react";
import { Link } from "react-router-dom";
import { Client } from "../../../../global/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "react-tooltip";
import {
  formatCNPJ,
  formatCPF,
} from "../../../../global/utils/formatters";

interface Props {
  clients: Client[];
  selectedItems: Set<string>;
  onToggleSelect: (id: string) => void;
}

export const Table: React.FC<Props> = ({
  clients,
  selectedItems,
  onToggleSelect,
}) => (
  <table className="table">
    <thead>
      <tr>
        <th>CNPJ/CPF</th>
        <th>Nome</th>
        <th>Email</th>
        <th>Equipe</th>
        <th>Operador</th>
        <th>Itens Financeiro</th>
      </tr>
    </thead>
    <tbody>
      {clients.map((client) => (
        <tr key={client.id}>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            }
            `}
          >
            {client.cnpj
              ? formatCNPJ(client.cnpj)
              : client.cpf
              ? formatCPF(client.cpf)
              : ""}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            }
              `}
          >
            {client.responsavel}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            }
              `}
          >
            {client.email1}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            } `}
          >
            {client.equipeSupervisor}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            } `}
          >
            {client.operador.replace(/\./g, " ")}
          </td>

          <td className="icon-container">
            <Link
              to={`/contrato/${client.id}`}
              data-tooltip-id="tooltip-view-contract"
              data-tooltip-content="Visualizar contrato"
            >
              <FontAwesomeIcon
                icon={faEye}
                className="icon-spacing text-dark"
              />
              <Tooltip
                id="tooltip-view-contract"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            <Link
              to={`/fichafinanceiro/${client.id}`}
              data-tooltip-id="tooltip-financeiro-file"
              data-tooltip-content="Ficha do Financeiro"
            >
              <FontAwesomeIcon
                icon={faTableList}
                className="icon-spacing text-dark"
                data-tooltip-content="Acessar ficha Pós Venda"
              />
              <Tooltip
                id="tooltip-financeiro-file"
                place="top"
                className="custom-tooltip"
              />
            </Link>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
