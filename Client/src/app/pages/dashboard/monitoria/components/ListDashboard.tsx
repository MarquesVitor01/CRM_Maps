import React, { useState, useEffect, useMemo } from "react";
import { Pagination } from "../../components/Pagination";
import { Table } from "./Table";
import { Header } from "./Header";
import { useAuth } from "../../../../global/Config/context/AuthContext";
import { useMonitoria } from "../hooks/useMonitoria";
import { FiltersModal } from "../../components/FiltersModal";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

interface ListDashboardProps {
  setTotalVendas: (total: number) => void;
  setTotalRealizados: (total: number) => void;
}

export const ListDashboard: React.FC<ListDashboardProps> = ({
  setTotalVendas,
  setTotalRealizados,
}) => {
  const {
    clients,
    loading,
    applyFilters,
    setFilters,
    searchTerm,
    setSearchTerm,
    setActiveSearchTerm,
  } = useMonitoria(setTotalVendas, setTotalRealizados);

  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const [totalVendasState, setTotalVendasState] = useState(0);
  const [totalRealizadosState, setTotalRealizadosState] = useState(0);
  const [totalRealizadosDiario, setTotalRealizadosDiario] = useState(0);
  const [totalPendentesDiario, setTotalPendentesDiario] = useState(0);

  const [showOnlyPendentes, setShowOnlyPendentes] = useState(false);

  const itemsPerPage = 5;
  const { nome } = useAuth();

  const isConcluida = (v: any) =>
    v?.monitoriaConcluidaYes === true ||
    v?.monitoriaConcluidaYes === "true" ||
    v?.monitoriaConcluidaYes === "Yes" ||
    v?.monitoriaConcluida === true;

  const refDate = (v: any) =>
    new Date(v?.dataHorario || v?.data || v?.createdAt || new Date());

  const sameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const filteredByHook = applyFilters();
  const filteredClients = useMemo(
    () =>
      showOnlyPendentes
        ? filteredByHook.filter((v) => !isConcluida(v))
        : filteredByHook,
    [filteredByHook, showOnlyPendentes]
  );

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
    setTotalVendasState(clients.length);
    setTotalRealizadosState(clients.filter((v) => isConcluida(v)).length);

    const hoje = new Date();
    const realizadosHoje = clients.filter(
      (v) => isConcluida(v) && sameDay(refDate(v), hoje)
    ).length;

    const pendentesHoje = clients.filter(
      (v) => !isConcluida(v) && sameDay(refDate(v), hoje)
    ).length;

    setTotalRealizadosDiario(realizadosHoje);
    setTotalPendentesDiario(pendentesHoje);
  }, [clients]);

  useEffect(() => {
    const savedFilters = localStorage.getItem("vendaFilters");
    if (savedFilters) setFilters(JSON.parse(savedFilters));
  }, [setFilters]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filteredClients.length, showOnlyPendentes]);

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
                  <FontAwesomeIcon icon={faUser} color="#fff" />
                </Link>
              </div>
            </div>
            <div className="header-info">
              <div className="col-md-3 info-item">
                <h3>Total de Clientes</h3>
                <p>{totalVendasState}</p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Total Realizados</h3>
                <p>{totalRealizadosState}</p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Realizados Hoje</h3>
                <p>{totalRealizadosDiario}</p>
              </div>
              <div className="col-md-3 info-item">
                <h3>Pendentes Hoje</h3>
                <p>{totalPendentesDiario}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="list-dashboard">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={() => setActiveSearchTerm(searchTerm)}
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
          onOpenDelete={() => alert("TODO: implementar exclusão")}
          canDelete={selectedItems.size > 0}
          onDownload={() => alert("TODO: implementar exportação")}
          showConcluidas={showOnlyPendentes}
          toggleConcluido={() => setShowOnlyPendentes((s) => !s)}
        />

        {loading ? (
          <div>Carregando...</div>
        ) : filteredClients.length === 0 ? (
          <div>Não existem vendas a exibir.</div>
        ) : (
          <>
            <Table
              clients={currentClients}
              selectedItems={selectedItems}
              onToggleSelect={(id) =>
                setSelectedItems((prev) => {
                  const copy = new Set(prev);
                  copy.has(id) ? copy.delete(id) : copy.add(id);
                  return copy;
                })
              }
            />
            <Pagination
              total={totalPages}
              current={currentPage}
              onChange={setCurrentPage}
            />
            <FiltersModal
              open={showFilters}
              onClose={() => setShowFilters(false)}
              onApply={(f) => setFilters(f)}
            />
          </>
        )}
      </div>
    </>
  );
};
