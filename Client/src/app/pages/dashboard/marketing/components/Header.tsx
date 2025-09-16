import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faPlus,
  faTrashAlt,
  faFilter,
  faBroom,
  faX,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { Tooltip } from "react-tooltip";

interface Props {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onSearch: () => void;
  onOpenFilters: () => void;
  onClearFilters: () => void;
  onDownload: () => void;
  onOpenDelete: () => void;
  canDelete: boolean;
  showConcluidas: boolean;
  toggleConcluido: () => void;
}

export const Header: React.FC<Props> = ({
  searchTerm,
  setSearchTerm,
  onSearch,
  onOpenFilters,
  onClearFilters,
  onOpenDelete,
  canDelete,
  showConcluidas,
  toggleConcluido,
}) => (
  <div className="header-list">
    <div className="header-content">
      <h2>Marketing | Pós Venda</h2>
      <div className="search-container">
        <button
          onClick={onSearch}
          className="search-button"
          data-tooltip-id="search-tooltip"
          data-tooltip-content="Pesquisar"
        >
          <Tooltip id="search-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faSearch} />
        </button>
        <input
          type="text"
          className="search-input"
          placeholder="Pesquisar..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && onSearch()}
        />
      </div>

      <div className="selects-container">
        <Link to="/add" className="create-btn" data-tooltip-id="add-tooltip">
          <Tooltip id="add-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faPlus} />
        </Link>

        {canDelete && (
          <button
            onClick={onOpenDelete}
            className="remove-btn"
            data-tooltip-id="remove-tooltip"
            data-tooltip-content="Remover selecionados"
          >
            <Tooltip
              id="remove-tooltip"
              place="top"
              className="custom-tooltip"
            />
            <FontAwesomeIcon icon={faTrashAlt} />
          </button>
        )}

        <button
          onClick={onOpenFilters}
          className="filtros-btn"
          data-tooltip-id="filter-tooltip"
          data-tooltip-content="Aplicar filtros"
        >
          <Tooltip id="filter-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faFilter} color="#fff" />
        </button>

        <button
          onClick={onClearFilters}
          className="filtros-btn"
          data-tooltip-id="clear-tooltip"
          data-tooltip-content="Limpar filtros"
        >
          <Tooltip id="clear-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faBroom} color="#fff" />
        </button>

        {showConcluidas ? (
          <button className="remove-btn" onClick={toggleConcluido}>
            <FontAwesomeIcon icon={faX} color="#fff" />
          </button>
        ) : (
          <button className="concluido-btn" onClick={toggleConcluido}>
            <FontAwesomeIcon icon={faBars} color="#fff" />
          </button>
        )}
      </div>
    </div>
  </div>
);
