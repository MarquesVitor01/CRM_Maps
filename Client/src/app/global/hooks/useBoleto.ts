// src/hooks/useBoleto.ts
import { useState, useCallback, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../global/Config/firebase/firebaseConfig";
import { toast } from "react-toastify";
import { BoletoData, Client } from "../types";

export function useBoleto() {
  const { id } = useParams<{ id: string }>();
  const [clientData, setClientData] = useState<Client | null>(null);
  const [boletoDataList, setBoletoDataList] = useState<BoletoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingBoleto, setGeneratingBoleto] = useState(false);
  const [showRecorrencia, setShowRecorrencia] = useState(false);

  const fetchClientData = useCallback(async () => {
    if (!id) return;
    setLoading(true);

    try {
      const docRef = doc(db, "vendas", id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) throw new Error("Cliente não encontrado");

      const data = docSnap.data() as Client;
      setClientData(data);
      setBoletoDataList(Array.isArray(data.boleto) ? data.boleto : []);
    } catch (error: any) {
      toast.error(error.message || "Erro ao buscar cliente");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchClientData();
  }, [fetchClientData]);

  const NomeRecorrente = clientData?.responsavel
    ? `R - ${clientData.responsavel}`
    : "Nome Padrão";

  const updateBoletosFirestore = async (boletos: BoletoData[]) => {
    if (!id) return;
    try {
      const docRef = doc(db, "vendas", id);
      await updateDoc(docRef, { boleto: boletos });
    } catch (error) {
      toast.error("Falha ao atualizar boletos no banco de dados.");
    }
  };

  const generateBoletos = async (
    url: string,
    isCpf: boolean,
    parcelas: number
  ) => {
    if (!clientData || !parcelas) return;
    setGeneratingBoleto(true);

    try {
      const boletosGerados: BoletoData[] = [];
      const vencimentoBase = new Date(clientData.dataVencimento);
      const diaVencimento = vencimentoBase.getDate(); 

      for (let i = 0; i < parcelas; i++) {
        const vencimento = new Date(vencimentoBase);
        vencimento.setMonth(vencimento.getMonth() + i);
        vencimento.setDate(diaVencimento);

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer <ACCESS_TOKEN>`,
          },
          body: JSON.stringify({
            ...(isCpf
              ? {
                  name:
                    clientData.contrato === "Recorencia"
                      ? NomeRecorrente
                      : clientData.responsavel,
                  cpf: clientData.cpf,
                  birth: "1977-01-15",
                }
              : {
                  juridical_person: {
                    corporate_name: clientData.razaoSocial,
                    cnpj: clientData.cnpj,
                  },
                }),
            email: clientData.email1,
            phone_number: clientData.celular,
            address: {
              street: clientData.enderecoComercial,
              number: clientData.numeroResidencial,
              neighborhood: clientData.bairro,
              zipcode: clientData.cep,
              city: clientData.cidade,
              complement: "",
              state: clientData.estado,
            },
            items: [
              {
                name: clientData.validade,
                value:
                  parcelas === 1
                    ? Number(clientData.valorVenda)
                    : Number(clientData.valorParcelado),
                amount: 1,
              },
            ],
            account: clientData.equipeMsg,
            dataVencimento: vencimento.toISOString().split("T")[0],
          }),
        });

        if (!response.ok) throw new Error("Erro na API ao gerar boleto.");

        const { data } = await response.json();
        boletosGerados.push({
          barcode: data.barcode,
          pix: data.pix?.qrcode || "N/A",
          billetLink: data.billet_link,
          expireAt: vencimento.toISOString(),
          pdfLink: data.pdf.charge,
          status: data.status,
          chargeId: data.charge_id,
          link: data.link,
        });
      }

      const novosBoletos = [...boletoDataList, ...boletosGerados];
      setBoletoDataList(novosBoletos);
      await updateBoletosFirestore(novosBoletos);

      setShowRecorrencia(true);
      toast.success("Boletos gerados com sucesso!");
    } catch (error: any) {
      toast.error(error.message || "Erro ao gerar boletos");
    } finally {
      setGeneratingBoleto(false);
    }
  };

  const fetchBoletoDetails = async (chargeId: string) => {
    try {
      if (!chargeId || !clientData?.account) return;
      const response = await fetch(
        `http://localhost:5000/v1/charge/${chargeId}?account=${clientData.account}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer <ACCESS_TOKEN>`,
          },
        }
      );

      if (!response.ok)
        throw new Error("Erro ao buscar informações do boleto.");

      const boletoDetails = await response.json();

      const updatedBoletos = boletoDataList.map((b) =>
        b.chargeId === chargeId ? { ...b, status: boletoDetails.status } : b
      );
      setBoletoDataList(updatedBoletos);
      await updateBoletosFirestore(updatedBoletos);
      toast.success("Status do boleto atualizado!");
    } catch (error: any) {
      toast.error(error.message || "Erro ao atualizar boleto.");
    }
  };

  return {
    clientData,
    boletoDataList,
    loading,
    generatingBoleto,
    showRecorrencia,
    setShowRecorrencia,
    generateBoletos,
    fetchBoletoDetails,
  };
}
