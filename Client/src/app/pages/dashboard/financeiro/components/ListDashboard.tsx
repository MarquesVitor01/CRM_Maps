import React, { useState, useEffect, useMemo } from "react";
import { Pagination } from "../../components/Pagination";
import { Table } from "./Table";
import { Header } from "./Header";
import { useAuth } from "../../../../global/Config/context/AuthContext";
import { useFinanceiro } from "../hooks/useFinanceiro";
import { FiltersModal } from "../../components/FiltersModal";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

export const ListDashboard: React.FC = () => {
  const [totalClients, setTotalClients] = useState(0);
  const [totalPagantes, setTotalPagantes] = useState(0);
  const [totalRecebido, setTotalRecebido] = useState(0);
  const [totalInadimplentes, setTotalInadimplentes] = useState(0);

  const {
    loading,
    applyFilters,
    filters,
    setFilters,
    searchTerm,
    setSearchTerm,
  } = useFinanceiro(
    setTotalClients,
    setTotalPagantes,
    setTotalRecebido,
    setTotalInadimplentes
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const itemsPerPage = 5;
  const { nome } = useAuth();

  const filteredClients = applyFilters();
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
  const currentClients = useMemo(
    () =>
      filteredClients.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [filteredClients, currentPage]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filteredClients.length]);

  return (
    <>
      <section>
        <div className="header-dash">
          <div className="">
<div className="bemvindo-text">
              <div>
                <h3>Olá, {nome.replace(/\./g, " ")}</h3>
              </div>
              <div className="">
                <Link to={"/perfil"} className="btn btn-user">
                  <FontAwesomeIcon icon={faUser} color="#fff"/>
                </Link>
              </div>
            </div>

            <div className="header-info ">
              <div className="col-md-3 info-item">
                <h3>Total de Clientes</h3>
                <p>{totalClients}</p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Total de Pagantes</h3>
                <p>{totalPagantes}</p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Total Recebido</h3>
                <p>
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(Number(totalRecebido) / 100)}
                </p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Inadimplentes</h3>
                <p>{totalInadimplentes}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="list-dashboard">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={() => setFilters((f) => ({ ...f, search: searchTerm }))}
          onOpenFilters={() => setShowFilters(true)}
          onClearFilters={() =>
            setFilters({
              startDate: "",
              endDate: "",
              dueDate: "",
              saleType: "",
              saleEquipe: "",
              salesPerson: "",
              saleGroup: "",
              search: "",
              inadimplente: false,
            })
          }
          showInadimplentes={filters?.inadimplente ?? false}
          toggleInadimplentes={() =>
            setFilters((f) => ({ ...f, inadimplente: !f.inadimplente }))
          }
        />

        {loading ? (
          <div>Carregando...</div>
        ) : filteredClients.length === 0 ? (
          <div>Não existem clientes a exibir.</div>
        ) : (
          <>
            <Table
              clients={currentClients}
              selectedItems={new Set()}
              onToggleSelect={() => {}}
            />

            <FiltersModal
              open={showFilters}
              onClose={() => setShowFilters(false)}
              onApply={(f) => setFilters(f)}
            />
          </>
        )}
      </div>
      <Pagination
        total={totalPages}
        current={currentPage}
        onChange={setCurrentPage}
      />
    </>
  );
};
