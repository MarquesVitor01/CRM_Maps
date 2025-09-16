import React from "react";
import { Link } from "react-router-dom";
import { Client } from "../../../../global/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faCircleXmark,
  faEye,
  faMarker,
  faMoneyCheckDollar,
  faTableList,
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
  selectedItems,
  onToggleSelect,
}) => (
  <table className="table">
    <thead>
      <tr>
        <th></th>
        <th>Realizado</th>
        <th>CNPJ/CPF</th>
        <th>Nome</th>
        <th>Email</th>
        <th>Operador</th>
        <th>Monitor</th>
        <th>Encaminhamento</th>
        <th>Itens/MKT</th>
        <th>Itens/PÓS</th>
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
          <td
            className={`text-center ${
              selectedItems.has(client.id) ? "selected" : ""
            }`}
          >
            {client.posVendaConcuida? (
              <FontAwesomeIcon
                icon={faCheckCircle}
                color="green"
                title="Concluída"
              />
            ) : (
              <FontAwesomeIcon
                icon={faCircleXmark}
                color="red"
                title="Pendente"
              />
            )}
                       
          </td>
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
            {client.operador.replace(/\./g, " ")}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            } `}
          >
            {client.nomeMonitor}
          </td>
          <td
            className={`${
              client.servicosConcluidos ? "servicos-realizados" : ""
            } `}
          >
            {client.dataHorario}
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
              to={`/fichamarketing/${client.id}`}
              data-tooltip-id="tooltip-marketing-file"
              data-tooltip-content="Ficha de marketing"
            >
              <FontAwesomeIcon
                icon={faTableList}
                className="icon-spacing text-dark"
              />
              <Tooltip
                id="tooltip-marketing-file"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            <Link to={`/fichamsgmarketing/${client.id}`}>
              <FontAwesomeIcon
                icon={faMarker}
                className="icon-spacing text-dark"
                data-tooltip-id="tooltip-msg"
                data-tooltip-content="Mgs Marketing"
              />
              <Tooltip
                id="tooltip-msg"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            {/* <Link to={`/fichamsgmonitoria/${client.id}`}>
              <FontAwesomeIcon
                icon={faMessage}
                className="icon-spacing text-dark"
                data-tooltip-id="tooltip-msg"
                data-tooltip-content="Msg Boas Vindas"
              />
              <Tooltip
                id="tooltip-msg"
                place="top"
                className="custom-tooltip"
              />
            </Link> */}
          </td>

          <td className="icon-container">
            <Link to={`/fichaboleto/${client.id}`}>
              <FontAwesomeIcon
                icon={faMoneyCheckDollar}
                className="icon-spacing text-dark"
                data-tooltip-id="tooltip-boleto"
                data-tooltip-content="Ver ficha de boleto"
              />
              <Tooltip
                id="tooltip-boleto"
                place="top"
                className="custom-tooltip"
              />
            </Link>
            <Link
              to={`/fichaposVenda/${client.id}`}
              data-tooltip-id="tooltip-posVenda-file"
              data-tooltip-content="Ficha de posVenda"
            >
              <FontAwesomeIcon
                icon={faTableList}
                className="icon-spacing text-dark"
                data-tooltip-id="tooltip-pos"
                data-tooltip-content="Acessar ficha Pós Venda"
              />
              <Tooltip
                id="tooltip-pos"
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
