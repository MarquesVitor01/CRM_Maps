import { useState } from "react";
import { FiltersModal } from "../../components/FiltersModal";
import { ExclusionModal } from "../../components/ExclusionModal";
import { Pagination } from "../../components/Pagination";
import { VendasTable } from "./Table";
import { Header } from "./Header";
import { useAuth } from "../../../../global/Config/context/AuthContext";
import { useVendas } from "../hooks/useVendas";
import * as XLSX from "xlsx";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

export const ListDashboard: React.FC<{
  setTotalVendas: (total: number) => void;
}> = ({ setTotalVendas }) => {
  const {
    loading,
    applyFilters,
    setFilters,
    searchTerm,
    setSearchTerm,
    setActiveSearchTerm,
    removeVendasSelecionadas,
    clients,
  } = useVendas(setTotalVendas);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [motivo, setMotivo] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 5;

  const { nome } = useAuth();

  const totalVendas = clients.length;

  const hoje = new Date();
  const vendasDia = clients.filter(
    (v) => new Date(v.data).toDateString() === hoje.toDateString()
  ).length;

  const filteredClients = applyFilters();
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
  const currentClients = filteredClients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const downloadClients = () => {
    const ws = XLSX.utils.json_to_sheet(filteredClients);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "vendas");
    XLSX.writeFile(wb, "planilha_vendas.xlsx");
  };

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
                <p>{totalVendas}</p>
              </div>
              <div className="col-md-6 info-item">
                <h3>Vendas Diárias</h3>
                <p>{vendasDia}</p>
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
          onDownload={downloadClients}
          onOpenDelete={() => setShowDelete(true)}
          canDelete={selectedItems.size > 0}
        />

        {loading ? (
          <div>Carregando...</div>
        ) : filteredClients.length === 0 ? (
          <div>Não existem vendas a exibir.</div>
        ) : (
          <>
            <VendasTable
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
          </>
        )}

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
      </div>
      <Pagination
        total={totalPages}
        current={currentPage}
        onChange={setCurrentPage}
      />
    </>
  );
};
