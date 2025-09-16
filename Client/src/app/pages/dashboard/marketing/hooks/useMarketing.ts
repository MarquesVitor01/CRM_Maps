import { useState, useEffect, useCallback } from "react";
import {
  collection,
  onSnapshot,
  doc,
  deleteDoc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "../../../../global/Config/firebase/firebaseConfig";
import { getAuth } from "firebase/auth";
import { Client, Filters } from "../../../../global/types";
import { useAuth } from "../../../../global/Config/context/AuthContext";

export function useMarketing(
  setTotalClients: (total: number) => void,
  setTotalRealizados: (total: number) => void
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
  const [activeSearchTerm, setActiveSearchTerm] = useState("");

  const { nome, cargo } = useAuth();
  const auth = getAuth();
  const userId = auth.currentUser?.uid;
  const adminUserId = process.env.REACT_APP_ADMIN_USER_ID;
  const SupervisorUserId = "wWLmbV9TIUemmTkcMUSAQ4xGlju2";

  useEffect(() => {
    if (!userId) return;
    setLoading(true);

    const cacheKey = `marketingCache_${userId}`;
    const marketingCollection = collection(db, "marketings");

    const unsubscribe = onSnapshot(marketingCollection, (snapshot) => {
      const cachedData = localStorage.getItem(cacheKey);
      const marketingList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Client[];

      let updated = false;
      snapshot.docChanges().forEach((change) => {
        if (["added", "modified", "removed"].includes(change.type)) {
          updated = true;
        }
      });

      if (updated || !cachedData) {
        let filteredMarketing: Client[] = [];

        if (
          userId === adminUserId ||
          userId === SupervisorUserId ||
          cargo === "admin"
        ) {
          filteredMarketing = marketingList;
        } else if (cargo === "supervisor") {
          if (nome.toLowerCase() === "supervisor.frank") {
            filteredMarketing = marketingList.filter(
              (v) => v.equipeSupervisor === "equipe_frank"
            );
          } else if (nome.toLowerCase() === "supervisor.rodrigo") {
            filteredMarketing = marketingList.filter(
              (v) => v.equipeSupervisor === "equipe_rodrigo"
            );
          }
        } else {
          filteredMarketing = marketingList.filter((v) => v.operador === nome);
        }

        setClients(filteredMarketing);
        setTotalClients(filteredMarketing.length);

        const totalRealizados = filteredMarketing.filter(
          (v) => v.servicosConcluidos
        ).length;
        setTotalRealizados(totalRealizados);

        localStorage.setItem(cacheKey, JSON.stringify(filteredMarketing));
      } else {
        const data: Client[] = JSON.parse(cachedData);
        setClients(data);
        setTotalClients(data.length);
        setTotalRealizados(
          data.filter((v) => v.servicosConcluidos).length
        );
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId, nome, cargo, adminUserId, SupervisorUserId, setTotalClients, setTotalRealizados]);

  const applyFilters = useCallback(() => {
    const lowerCaseTerm = activeSearchTerm.toLowerCase();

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

      return (
        matchesSearch &&
        isDateInRange &&
        isDueDateValid &&
        (saleType ? client.contrato === saleType : true) &&
        (saleEquipe ? client.equipeSupervisor === saleEquipe : true)
      );
    });
  }, [clients, filters, activeSearchTerm]);

  const removeVendasSelecionadas = async (
    selectedItems: Set<string>,
    infoCancelamento: string
  ) => {
    if (!infoCancelamento.trim() || selectedItems.size === 0) {
      alert("Por favor, forneça um motivo para o cancelamento.");
      return;
    }

    const deletePromises = Array.from(selectedItems).map(async (id) => {
      const vendaDoc = doc(db, "vendas", id);
      const vendaData = (await getDoc(vendaDoc)).data();
      if (vendaData) {
        await setDoc(doc(db, "cancelados", id), {
          ...vendaData,
          infoCancelamento,
          deletedAt: new Date(),
        });
      }
      await deleteDoc(vendaDoc);
    });

    await Promise.all(deletePromises);

    const novasVendas = clients.filter((v) => !selectedItems.has(v.id));
    setClients(novasVendas);
    setTotalClients(novasVendas.length);

    if (userId) {
      localStorage.setItem(`monitoriaCache_${userId}`, JSON.stringify(novasVendas));
    }
  };

  return {
    clients,
    loading,
    filters,
    setFilters,
    searchTerm,
    setSearchTerm,
    setActiveSearchTerm,
    applyFilters,
    removeVendasSelecionadas,
  };
}
