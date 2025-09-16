import React from "react";
import { Link } from "react-router-dom";
import { Client } from "../../../../global/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faMoneyCheckDollar,
} from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "react-tooltip";
import {
  formatarTelefone,
  formatCNPJ,
  formatCPF,
} from "../../../../global/utils/formatters";

interface Props {
  clients: Client[];
  selectedItems: Set<string>;
  onToggleSelect: (id: string) => void;
}

export const VendasTable: React.FC<Props> = ({
  clients,
  selectedItems,
  onToggleSelect,
}) => (
  <table className="table">
    <thead>
      <tr>
        <th></th>
        <th>CNPJ/CPF</th>
        <th>Nome</th>
        <th>Email</th>
        <th>Whatsapp</th>
        <th>Operador</th>
        <th>Grupo</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {clients.map((client) => (
        <tr key={client.id}>
          <td>
            <input
              type="checkbox"
              checked={selectedItems.has(client.id)}
              onChange={() => onToggleSelect(client.id)}
            />
          </td>
          <td>
            {client.cnpj
              ? formatCNPJ(client.cnpj)
              : client.cpf
              ? formatCPF(client.cpf)
              : ""}
          </td>
          <td>{client.responsavel}</td>
          <td>{client.email1}</td>
          <td>{formatarTelefone(client.whatsapp)}</td>
          <td>{client.operador.replace(/\./g, " ")}</td>
          <td>{client.account}</td>
          <td className="icon-container">
            <Link
              to={`/editcontrato/${client.id}`}
              className="icon-spacing text-dark"
              data-tooltip-id="tooltip-edit"
              data-tooltip-content="Editar contrato"
            >
              <FontAwesomeIcon icon={faEdit} />
              <Tooltip
                id="tooltip-edit"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            <Link
              to={`/contrato/${client.id}`}
              className="icon-spacing text-dark"
              data-tooltip-id="tooltip-contrato"
              data-tooltip-content="Visualizar contrato"
            >
              <FontAwesomeIcon icon={faEye} />
              <Tooltip
                id="tooltip-contrato"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            <Link to={`/fichaboleto/${client.id}`} className="icon-spacing text-dark" data-tooltip-id="tooltip-boleto" data-tooltip-content="Ver ficha de boleto">
              <FontAwesomeIcon icon={faMoneyCheckDollar} />
              <Tooltip
                id="tooltip-boleto"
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
