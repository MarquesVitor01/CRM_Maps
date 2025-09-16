import React, { useEffect, useState } from "react";
import "./Styles/fichamonitoria.css";
import { FichaMonitoriaConfirmacao } from "./Components/FichaMonitoriaConfirmacao";
import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  db,
  storage as firebaseStorage,
} from "../../../global/Config/firebase/firebaseConfig";
import ConfirmModal from "../components/ConfirmModal";
import { See } from "../../Contrato/See/See";
import { Client } from "../../../global/types";

export const FichaMonitoria: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [clientData, setClientData] = useState<Client | null>(null);
  const [showModalConfirmAdd, setShowModalConfirmAdd] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchClientData = async () => {
      if (!id) return;

      try {
        const docSnap = await getDoc(doc(db, "vendas", id));
        if (docSnap.exists()) setClientData(docSnap.data() as Client);
        else console.log("Cliente não encontrado.");
      } catch (error) {
        console.error("Erro ao buscar os dados do cliente: ", error);
      }
    };

    fetchClientData();
  }, [id]);

  const getProximoOperadorMarketing = async (): Promise<string | null> => {
    try {
      const snapshot = await getDocs(collection(db, "usuarios"));
      const operadoresMarketing = snapshot.docs
        .map((doc) => doc.data())
        .filter((user) => user.cargo === "marketing")
        .sort((a, b) => a.nome.localeCompare(b.nome));

      if (!operadoresMarketing.length) return null;

      const controleRef = doc(db, "controleDistribuicao", "operadorAtual");
      const controleSnap = await getDoc(controleRef);
      let indexAtual = controleSnap.exists()
        ? controleSnap.data().indexAtual || 0
        : 0;

      const operador = operadoresMarketing[indexAtual];
      await setDoc(controleRef, {
        indexAtual: (indexAtual + 1) % operadoresMarketing.length,
      });

      return operador.nome;
    } catch (error) {
      console.error("Erro ao buscar operador de marketing:", error);
      return null;
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id: key, type, value } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setClientData((prev) =>
      prev ? { ...prev, [key]: type === "checkbox" ? checked : value } : prev
    );
  };

  const updateClientData = async () => {
    if (!id || !clientData) return;

    try {
      const proximoOperador = await getProximoOperadorMarketing();

      const monitoriaHorario = new Date().toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      const updatedData: Client & { monitoriaHorario?: string } = {
        ...clientData,
        operadorMkt: proximoOperador || "",
        monitoriaHorario,
      };

      const dataToUpdate = Object.fromEntries(
        Object.entries(updatedData).filter(
          ([, value]) => value !== "" && value !== null && value !== undefined
        )
      );

      if (!Object.keys(dataToUpdate).length) {
        console.error("Nenhum campo válido para atualizar.");
        return;
      }

      await setDoc(doc(db, "vendas", id), dataToUpdate, { merge: true });

      if (clientData.monitoriaConcluidaYes)
        await handleAdicionarClienteMarketing(updatedData);

      navigate("/monitoria");
    } catch (error) {
      console.error("Erro ao atualizar os dados do cliente: ", error);
    }
  };

  const handleAdicionarClienteMarketing = async (dadosCliente: Client) => {
    if (!id) return;

    const marketingRef = doc(db, "marketings", id);
    const marketingSnap = await getDoc(marketingRef);

    if (marketingSnap.exists()) {
      setShowModalConfirmAdd(true);
    } else {
      await setDoc(marketingRef, {
        ...dadosCliente,
        origem: "monitoria",
        dataAdicionado: new Date().toISOString(),
      });
      console.log("Cliente adicionado à coleção 'marketings'");
    }
  };

  const handleConfirmAddDuplicate = async () => {
    setShowModalConfirmAdd(false);
    if (!id || !clientData) return;

    let copyNumber = 1;
    let newId = `${id}_copia${copyNumber}`;
    let newDocRef = doc(db, "marketings", newId);

    while ((await getDoc(newDocRef)).exists()) {
      copyNumber++;
      newId = `${id}_copia${copyNumber}`;
      newDocRef = doc(db, "marketings", newId);
    }

    await setDoc(newDocRef, {
      ...clientData,
      origem: "monitoria",
      dataAdicionado: new Date().toISOString(),
      originalId: id,
      isCopy: true,
      copyNumber,
    });

    console.log(`Cliente adicionado como cópia com ID: ${newId}`);
  };

  const handleCancelAddDuplicate = () => setShowModalConfirmAdd(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateClientData();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0] || !clientData || !id) return;

    const file = e.target.files[0];
    const storageRef = ref(firebaseStorage, `images/${id}/${file.name}`);

    try {
      const snapshot = await uploadBytes(storageRef, file);
      const url = await getDownloadURL(snapshot.ref);

      setClientData((prev) => (prev ? { ...prev, imagemUrl: url } : prev));
      console.log("Imagem enviada com sucesso:", url);
    } catch (error) {
      console.error("Erro ao enviar a imagem:", error);
    }
  };

  return (
    <div className="ficha-monitoria">
      <div>
        <div className="row">
          <div className="mt-4 d-flex gap-4 justify-content-center">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => window.history.back()}
            >
              Sair
            </button>
            <button
              type="submit"
              form="form-confirmacao"
              className="btn btn-success"
            >
              Salvar
            </button>
          </div>

          <div className="col-md-6">
            <See />
          </div>

          <div className="col-md-6">
            <form id="form-confirmacao" onSubmit={handleSubmit}>
              <FichaMonitoriaConfirmacao
                form={clientData}
                handleInputChange={handleInputChange}
                handleImageUpload={handleImageUpload}
              />
            </form>
          </div>
        </div>
      </div>
      <ConfirmModal
        show={showModalConfirmAdd}
        title="Duplicar cliente"
        message="Este cliente já está na lista de markeging. Deseja fazer uma cópia dele?"
        onCancel={handleCancelAddDuplicate}
        onConfirm={handleConfirmAddDuplicate}
      />
    </div>
  );
};
