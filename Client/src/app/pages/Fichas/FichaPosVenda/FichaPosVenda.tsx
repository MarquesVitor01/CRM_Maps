import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MarketingForm } from "./Components/PosVendaForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeftLong } from "@fortawesome/free-solid-svg-icons";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../global/Config/firebase/firebaseConfig";
import ConfirmModal from "../components/ConfirmModal";
import "./Styles/FichaMarketing.css";

const ClientInfo: React.FC<{ clientData: any }> = ({ clientData }) => (
  <div className="card mb-4 p-4">
    <h2 className="text-center">Informações do Cliente</h2>
    {Object.entries({
      "CNPJ": clientData.cnpj,
      "Razão Social": clientData.razaoSocial,
      "Nome Fantasia": clientData.nomeFantasia,
      "Operador": clientData.operador,
      "Telefone": clientData.telefone || clientData.celular,
      "Whatsapp": clientData.whatsapp,
      "Valor da Venda": clientData.valorVenda,
      "Vencimento": clientData.dataVencimento,
      "Observações": clientData.observacoes
    }).map(([label, value]) => (
      <p key={label}><strong>{label}:</strong> {value}</p>
    ))}
  </div>
);

export const FichaPosVenda: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [clientData, setClientData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showModalConfirm, setShowModalConfirm] = useState(false);
  const [pendingFinanceiroData, setPendingFinanceiroData] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClientData = async () => {
      if (!id) return setLoading(false);
      try {
        const docSnap = await getDoc(doc(db, "marketings", id));
        if (docSnap.exists()) setClientData(docSnap.data());
        else console.log("Não encontrado");
      } catch (error) {
        console.error("Erro ao buscar os dados do cliente: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchClientData();
  }, [id]);

  const updateMarketingData = async (data: any) => {
    if (!id) return;
    try {
      await updateDoc(doc(db, "marketings", id), data);
      setClientData(data);
      console.log("Dados atualizados com sucesso!");
      if (data.posVendaConcuida) handleFinanceiro(data);
      navigate("/marketing");
    } catch (error) {
      console.error("Erro ao atualizar os dados de marketing: ", error);
    }
  };

  const handleFinanceiro = async (data: any) => {
    if (!id) return;
    const ref = doc(db, "financeiros", id);
    try {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setPendingFinanceiroData(data);
        setShowModalConfirm(true);
      } else {
        await setDoc(ref, data);
        console.log("Cliente adicionado à coleção financeiros");
      }
    } catch (error) {
      console.error("Erro ao adicionar cliente aos financeiros: ", error);
    }
  };

  const handleConfirmDuplicateFinanceiro = async () => {
    if (!pendingFinanceiroData || !id) return;

    let copyNumber = 1;
    let newId = `${id}_copia${copyNumber}`;
    let newDocRef = doc(db, "financeiros", newId);

    while ((await getDoc(newDocRef)).exists()) {
      copyNumber++;
      newId = `${id}_copia${copyNumber}`;
      newDocRef = doc(db, "financeiros", newId);
    }

    await setDoc(newDocRef, {
      ...pendingFinanceiroData,
      originalId: id,
      isCopy: true,
      copyNumber,
    });

    console.log(`Cliente adicionado como cópia com ID: ${newId}`);
    setShowModalConfirm(false);
    setPendingFinanceiroData(null);
  };

  const sairFicha = () => window.history.back();

  if (loading) return <p>Carregando...</p>;

  return clientData ? (
    <div className="fichaMarketing">
      <div className="container">
        <button
          className="btn btn-danger btn-sair-marketing"
          onClick={sairFicha}
        >
          <FontAwesomeIcon icon={faLeftLong} />
        </button>
        <div className="row">
          <div className="col-md-6">
            <ClientInfo clientData={clientData} />
          </div>
          <div className="col-md-6">
            <MarketingForm form={clientData} onSubmit={updateMarketingData} />
          </div>
        </div>
      </div>

      <ConfirmModal
        show={showModalConfirm}
        title="Duplicar Cliente"
        onCancel={() => {
          setShowModalConfirm(false);
          setPendingFinanceiroData(null);
        }}
        onConfirm={handleConfirmDuplicateFinanceiro}
        message="Este cliente já está na lista de financeiro. Deseja fazer uma cópia dele?"
      />
    </div>
  ) : null;
};
