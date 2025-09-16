import { useState, useEffect, useCallback } from "react";
import { collection, onSnapshot, doc, deleteDoc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../../../global/Config/firebase/firebaseConfig";
import { getAuth } from "firebase/auth";
import { Client, Filters } from "../../../../global/types";
import { useAuth } from "../../../../global/Config/context/AuthContext";

export function useVendas(setTotalVendas: (total: number) => void) {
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
    const cacheKey = `vendasCache_${userId}`;
    const vendasCollection = collection(db, "vendas");
    setLoading(true);

    const unsubscribe = onSnapshot(vendasCollection, (snapshot) => {
      const cachedData = localStorage.getItem(cacheKey);
      const vendasList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Client[];

      const newDataString = JSON.stringify(vendasList);
      const oldDataString = cachedData || "";

      let filteredVendas: Client[] = [];

      if (newDataString !== oldDataString) {
        if (userId === adminUserId || userId === SupervisorUserId || cargo === "admin") {
          filteredVendas = vendasList;
        } else if (cargo === "supervisor") {
          if (nome.toLowerCase() === "supervisor.frank") {
            filteredVendas = vendasList.filter((v) => v.equipeSupervisor === "equipe_frank");
          } else if (nome.toLowerCase() === "supervisor.rodrigo") {
            filteredVendas = vendasList.filter((v) => v.equipeSupervisor === "equipe_rodrigo");
          }
        } else {
          filteredVendas = vendasList.filter((v) => v.createdBy === userId);
        }

        setClients(filteredVendas);
        setTotalVendas(filteredVendas.length);
        localStorage.setItem(cacheKey, JSON.stringify(filteredVendas));
      } else if (cachedData) {
        const parsed = JSON.parse(cachedData);
        setClients(parsed);
        setTotalVendas(parsed.length);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId, nome, cargo, setTotalVendas, adminUserId]);

  const applyFilters = useCallback(() => {
    const lowerCaseTerm = activeSearchTerm.toLowerCase();
    return clients.filter((venda) => {
      const matchesSearch =
        (venda.cnpj?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.cpf?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.responsavel?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.email1?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.email2?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.operador?.toLowerCase().includes(lowerCaseTerm)) ||
        (venda.account?.toLowerCase().includes(lowerCaseTerm));

      const { startDate, endDate, dueDate, saleType, saleEquipe } = filters;
      const vendaData = new Date(venda.data);

      const isDateInRange =
        startDate && endDate
          ? vendaData >= new Date(startDate) && vendaData <= new Date(endDate)
          : startDate
          ? vendaData.toDateString() === new Date(startDate).toDateString()
          : true;

      const isDueDateValid = dueDate
        ? new Date(venda.dataVencimento).toDateString() === new Date(dueDate).toDateString()
        : true;

      return (
        matchesSearch &&
        isDateInRange &&
        isDueDateValid &&
        (saleType ? venda.contrato === saleType : true) &&
        (saleEquipe ? venda.equipeSupervisor === saleEquipe : true)
      );
    });
  }, [activeSearchTerm, clients, filters]);

  const removeVendasSelecionadas = async (selectedItems: Set<string>, infoCancelamento: string) => {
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

    setTotalVendas(novasVendas.length);

    if (userId) {
      localStorage.removeItem(`vendasCache_${userId}`);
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
