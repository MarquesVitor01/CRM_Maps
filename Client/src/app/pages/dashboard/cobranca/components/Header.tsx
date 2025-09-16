import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faFilter, faBroom } from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "react-tooltip";

interface Props {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onSearch: () => void;
  onOpenFilters: () => void;
  onClearFilters: () => void;
}

export const Header: React.FC<Props> = ({
  searchTerm,
  setSearchTerm,
  onSearch,
  onOpenFilters,
  onClearFilters,
}) => (
  <div className="header-list">
    <div className="header-content">
      <h2>Cobrança</h2>

      <div className="search-container">
        <button onClick={onSearch} className="search-button">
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
        <button onClick={onOpenFilters} className="filtros-btn">
          <Tooltip id="filter-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faFilter} color="#fff" />
        </button>

        <button onClick={onClearFilters} className="filtros-btn">
          <Tooltip id="clear-tooltip" place="top" className="custom-tooltip" />
          <FontAwesomeIcon icon={faBroom} color="#fff" />
        </button>
      </div>
    </div>
  </div>
);
