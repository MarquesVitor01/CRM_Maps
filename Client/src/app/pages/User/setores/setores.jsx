import "./components/Setores.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faBullhorn,
  faDollarSign,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../../global/Config/context/AuthContext";
import { Tooltip } from "react-tooltip";

export const Setores = () => {
  // const [mostrarDetalhesVendas, setMostrarDetalhesVendas] = useState(false);

  // const handleVendasClick = () => {
  //   setMostrarDetalhesVendas(!mostrarDetalhesVendas);
  // };

  const { cargo } = useAuth();

  return (
    <div className="sector-selection container-fluid">
      <h1 className="title text-center">Escolha um Setor</h1>
      <div className="sector-container row justify-content-center">
        {(cargo === "vendas" || cargo === "supervisor" || cargo === "adm") && (
          <Link
            // onClick={handleVendasClick}
            to="/vendas"
            className="sector col-10 col-md-4"
            data-tooltip-id="tooltip-vendas"
            data-tooltip-content="Acessar setor de vendas"
          >
            <div className="sector-content">
              <FontAwesomeIcon icon={faChartLine} className="sector-icon" />
              <h2>Vendas</h2>
              <p>Clique aqui para acessar a área de vendas.</p>
              <Tooltip
                id="tooltip-vendas"
                place="top"
                className="custom-tooltip"
              />
              {/* {mostrarDetalhesVendas && (
                <div className="overlay">
                  <div className="vendas-detalhes">
                    <button onClick={handleVendasClick} className="btn-closed">
                      <FontAwesomeIcon icon={faClose} />
                    </button>
                    <Link to="/vendas" className="btn btn-primary">
                      Acessar Divulgação
                    </Link>
                    <Link to="/dashboard" className=" btn btn-primary">
                      Acessar Vendas de Sites
                    </Link>
                  </div>
                </div>
              )} */}
            </div>
          </Link>
        )}

        {(cargo === "marketing" ||
          cargo === "supervisor" ||
          cargo === "adm") && (
          <Link
            to="/marketing"
            className="sector col-10 col-md-4 col-lg-3"
            data-tooltip-id="tooltip-marketing"
            data-tooltip-content="Acessar setor de marketing"
          >
            <div className="sector-content">
              <FontAwesomeIcon icon={faBullhorn} className="sector-icon" />
              <h2>Marketing</h2>
              <p>Clique aqui para ter uma visão do marketing.</p>
              <Tooltip
                id="tooltip-marketing"
                place="top"
                className="custom-tooltip"
              />
            </div>
          </Link>
        )}

        {(cargo === "financeiro" || cargo === "adm") && (
          <Link
            to="/financeiro"
            className="sector col-10 col-md-4 col-lg-3"
            data-tooltip-id="tooltip-financeiro"
            data-tooltip-content="Acessar setor do financeiro"
          >
            <div className="sector-content">
              <FontAwesomeIcon icon={faDollarSign} className="sector-icon" />
              <h2>Financeiro</h2>
              <p>Clique aqui para ver a situação financeira.</p>

              <Tooltip
                id="tooltip-financeiro"
                place="top"
                className="custom-tooltip"
              />
            </div>
          </Link>
        )}

        {(cargo === "cobranca" ||
          cargo === "supervisor" ||
          cargo === "adm") && (
          <Link
            to="/cobranca"
            className="sector col-10 col-md-4 col-lg-3"
            data-tooltip-id="tooltip-cobranca"
            data-tooltip-content="Acessar setor do cobrança"
          >
            <div className="sector-content">
              <FontAwesomeIcon icon={faMoneyBillWave} className="sector-icon" />
              <h2>Cobrança</h2>
              <p>Clique aqui para entender e monitorar a cobrança.</p>

              <Tooltip
                id="tooltip-cobranca"
                place="top"
                className="custom-tooltip"
              />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};
