import React, { useState, useEffect, useMemo } from "react";
import { Pagination } from "../../components/Pagination";
import { Table } from "./Table";
import { Header } from "./Header";
import { useAuth } from "../../../../global/Config/context/AuthContext";
import { useMarketing } from "../hooks/useMarketing";
import { FiltersModal } from "../../components/FiltersModal";
import { ExclusionModal } from "../../components/ExclusionModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faUser } from "@fortawesome/free-solid-svg-icons";

interface ListDashboardProps {
  setTotalClients: (total: number) => void;
  setTotalRealizados: (total: number) => void;
}

export const ListDashboard: React.FC<ListDashboardProps> = ({
  setTotalClients,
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
    removeVendasSelecionadas,
  } = useMarketing(setTotalClients, setTotalRealizados);

  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showDelete, setShowDelete] = useState(false);
  const [motivo, setMotivo] = useState("");

  const [totalVendasState, setTotalVendasState] = useState(0);
  const [totalRealizadosState, setTotalRealizadosState] = useState(0);

  const [showOnlyPendentes, setShowOnlyPendentes] = useState(false);

  const itemsPerPage = 5;
  const { nome } = useAuth();

  const isConcluida = (v: any) =>
    v?.servicosConcluidos === true ||
    v?.servicosConcluidos === "true" ||
    v?.servicosConcluidos === "Yes" ||
    v?.servicosConcluidos === true;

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
                  <FontAwesomeIcon icon={faUser} color="#fff"/>
                </Link>
              </div>
            </div>
            <div className="header-info">
              <div className="col-md-6 info-item">
                <h3>Total de Clientes</h3>
                <p>{totalVendasState}</p>
              </div>
              <div className="col-md-6 info-item">
                <h3>Total Realizados</h3>
                <p>{totalRealizadosState}</p>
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
          onOpenDelete={() => setShowDelete(true)}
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

            <ExclusionModal
              open={showDelete}
              onClose={() => setShowDelete(false)}
              motivo={motivo}
              setMotivo={setMotivo}
              onConfirm={async () => {
                await removeVendasSelecionadas(selectedItems, motivo);
                setSelectedItems(new Set());
                setMotivo("");
                setShowDelete(false);
              }}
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
