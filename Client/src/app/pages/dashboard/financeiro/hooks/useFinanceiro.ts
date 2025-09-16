import { useState, useEffect, useCallback } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../../../global/Config/firebase/firebaseConfig";
import { getAuth } from "firebase/auth";
import { Client, Filters } from "../../../../global/types";
import { useAuth } from "../../../../global/Config/context/AuthContext";

export function useFinanceiro(
  setTotalClients: (total: number) => void,
  setTotalPagantes: (total: number) => void,
  setTotalRecebido: (total: number) => void,
  setTotalInadimplentes: (total: number) => void
) {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({
    startDate: "",
    endDate: "",
    dueDate: "",
    saleType: "",
    saleEquipe: "",
    salesPerson: "",
    saleGroup: "",
    search: "",
    inadimplente: false,
  });
  const [searchTerm, setSearchTerm] = useState("");

  const { nome, cargo } = useAuth();
  const auth = getAuth();
  const userId = auth.currentUser?.uid;
  const adminUserId = process.env.REACT_APP_ADMIN_USER_ID;
  const SupervisorUserId = "wWLmbV9TIUemmTkcMUSAQ4xGlju2";

  useEffect(() => {
    if (!userId) return;
    setLoading(true);

    const cacheKey = `financeiroCache_${userId}`;
    const financeiroCollection = collection(db, "financeiros");

    const unsubscribe = onSnapshot(financeiroCollection, (snapshot) => {
      const cachedData = localStorage.getItem(cacheKey);
      const financeiroList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Client[];

      let updated = false;
      snapshot.docChanges().forEach((change) => {
        if (["added", "modified", "removed"].includes(change.type)) {
          updated = true;
        }
      });

      const processData = (data: Client[]) => {
        setClients(data);
        setTotalClients(data.length);

        const pagantes = data.filter((f) =>
          f.parcelasDetalhadas?.some((p) => p.pagamento === "pago")
        ).length;
        setTotalPagantes(pagantes);

        const recebido = data.reduce((total, f) => {
          const soma = (f.parcelasDetalhadas || []).reduce((acc, parcela) => {
            if (parcela.pagamento === "pago") {
              const valor = parseFloat(
                parcela?.valorPago && parcela.valorPago.trim() !== ""
                  ? parcela.valorPago
                  : "0"
              );
              return acc + (isNaN(valor) ? 0 : valor);
            }
            return acc;
          }, 0);
          return total + soma;
        }, 0);
        setTotalRecebido(recebido);

        const hoje = new Date();
        const inadimplentes = data.filter((f) =>
          f.parcelasDetalhadas?.some((p) => {
            const venc = new Date(p.dataVencimento);
            return (!p.pagamento || p.pagamento !== "pago") && venc < hoje;
          })
        ).length;
        setTotalInadimplentes(inadimplentes);

        localStorage.setItem(cacheKey, JSON.stringify(data));
      };

      if (updated || !cachedData) {
        let filteredFinanceiro: Client[] = [];

        if (
          userId === adminUserId ||
          userId === SupervisorUserId ||
          cargo === "admin"
        ) {
          filteredFinanceiro = financeiroList;
        } else if (cargo === "supervisor") {
          if (nome.toLowerCase() === "supervisor.frank") {
            filteredFinanceiro = financeiroList.filter(
              (v) => v.equipeSupervisor === "equipe_frank"
            );
          } else if (nome.toLowerCase() === "supervisor.rodrigo") {
            filteredFinanceiro = financeiroList.filter(
              (v) => v.equipeSupervisor === "equipe_rodrigo"
            );
          }
        } else {
          filteredFinanceiro = financeiroList.filter(
            (v) => v.operador === nome
          );
        }

        processData(filteredFinanceiro);
      } else {
        const data: Client[] = JSON.parse(cachedData);
        processData(data);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [
    userId,
    nome,
    cargo,
    adminUserId,
    SupervisorUserId,
    setTotalClients,
    setTotalPagantes,
    setTotalRecebido,
    setTotalInadimplentes,
  ]);

  const applyFilters = useCallback(() => {
    const lowerCaseTerm = searchTerm.toLowerCase();
    const hoje = new Date();

    return clients.filter((client) => {
      const matchesSearch =
        client.cnpj?.toLowerCase().includes(lowerCaseTerm) ||
        client.cpf?.toLowerCase().includes(lowerCaseTerm) ||
        client.responsavel?.toLowerCase().includes(lowerCaseTerm) ||
        client.email1?.toLowerCase().includes(lowerCaseTerm) ||
        client.email2?.toLowerCase().includes(lowerCaseTerm) ||
        client.operador?.toLowerCase().includes(lowerCaseTerm) ||
        client.account?.toLowerCase().includes(lowerCaseTerm);

      const { startDate, endDate, dueDate, saleType, saleEquipe } = filters;
      const vendaData = new Date(client.data);

      const isDateInRange =
        startDate && endDate
          ? vendaData >= new Date(startDate) && vendaData <= new Date(endDate)
          : startDate
          ? vendaData.toDateString() === new Date(startDate).toDateString()
          : true;

      const isDueDateValid = dueDate
        ? new Date(client.dataVencimento).toDateString() ===
          new Date(dueDate).toDateString()
        : true;

      const isInadimplente = client.parcelasDetalhadas?.some((p) => {
        const venc = new Date(p.dataVencimento);
        return (!p.pagamento || p.pagamento !== "pago") && venc < hoje;
      });

      return (
        matchesSearch &&
        isDateInRange &&
        isDueDateValid &&
        (saleType ? client.contrato === saleType : true) &&
        (saleEquipe ? client.equipeSupervisor === saleEquipe : true) &&
        (!filters.inadimplente || isInadimplente)
      );
    });
  }, [clients, filters, searchTerm]);

  return {
    clients,
    loading,
    filters,
    setFilters,
    searchTerm,
    setSearchTerm,
    applyFilters,
  };
}
