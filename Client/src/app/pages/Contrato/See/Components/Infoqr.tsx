import React from "react";
import { useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import {
  formatDateToBrazilian,
  formatValor,
} from "../../../../global/utils/formatters";
import { useClientData } from "../../../../global/hooks/useClientData";

export const Infoqr: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { clientData } = useClientData(id);

  return (
    clientData && (
      <div className="bonus  text-center gravacao">
        <h5 className="text-white cond-pagamento">CONDIÇÕES DE PAGAMENTO</h5>
        <div className="d-flex align-items-center check-termos">
          <p className="mb-0 ms-1 ">
            <FontAwesomeIcon icon={faCheckCircle} color="#007bff" size="lg" />
            {"  "}
            DECLARO TER RECEBIDO ATRAVÉS DA LIGAÇÃO TODAS INFORMAÇÕES REFERENTE
            AO PLANO CONTRATADO
            {clientData.renovacaoAutomatica === "nao" &&
              ", SEM RENOVAÇÃO AUTOMÁTICA"}
            .
          </p>
        </div>
        <div className="form-group-info">
          <p className="text-uppercase text-pagamento">
            {clientData.parcelas <= 1 &&
              (clientData.contrato === "Base" ||
                clientData.contrato === "Renovacao") && (
                <strong>
                  O plano escolhido é o{" "}
                  <u className="">{clientData.validade}</u>, com vigencia até{" "}
                  {clientData.dataVigencia}
                  <br />o valor do plano é de{" "}
                  <u>
                    R${" "}
                    {clientData.valorVenda
                      ? formatValor(clientData.valorVenda)
                      : ""}
                  </u>{" "}
                  , cujo vencimento ficou para o dia{" "}
                  {formatDateToBrazilian(clientData.dataVencimento)}.
                  {clientData.renovacaoAutomatica === "sim" && (
                    <>
                      <br />
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        color="#007bff"
                        size="lg"
                      />
                      {"  "}
                      RENOVAÇÃO AUTOMATICA.{" "}
                    </>
                  )}
                  <br /> AUTORIZO QUE A EMPRESA CONTRATADA REALIZE TODA
                  ASSESSORIA PARA OTIMIZAÇÃO DO PERFIL EM MINHA PAGINA DO GOOGLE
                  MAPS, E ESTOU CIENTE DE TODAS INFORMAÇÕES PRESENTES NESTE
                  DOCUMENTO.
                </strong>
              )}
            {clientData.parcelas > 1 &&
              clientData.contrato === "Recorencia" && (
                <strong>
                  O plano escolhido é o{" "}
                  <u className="">{clientData.validade}</u>, com vigencia até{" "}
                  {clientData.dataVigencia} <br />o valor do plano é de{" "}
                  <u>
                    R${" "}
                    {clientData.valorVenda
                      ? formatValor(clientData.valorVenda)
                      : ""}
                  </u>{" "}
                  , cujo vencimento ficou para o dia{" "}
                  {formatDateToBrazilian(clientData.dataVencimento)}. E suas
                  parcelas recorrentes no valor de{" "}
                  <u>
                    R${" "}
                    {clientData.parcelaRecorrente
                      ? formatValor(clientData.parcelaRecorrente)
                      : ""}
                  </u>{" "}
                  com vencimento para o dia {clientData.diaData} dos meses
                  subsequentes.
                  {clientData.renovacaoAutomatica === "sim" && (
                    <>
                      <br />
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        color="#007bff"
                        size="lg"
                      />
                      {"  "}
                      RENOVAÇÃO AUTOMATICA.{" "}
                    </>
                  )}
                  <br /> AUTORIZO QUE A EMPRESA CONTRATADA REALIZE TODA
                  ASSESSORIA PARA OTIMIZAÇÃO DO PERFIL EM MINHA PAGINA DO GOOGLE
                  MAPS, E ESTOU CIENTE DE TODAS INFORMAÇÕES PRESENTES NESTE
                  DOCUMENTO.
                </strong>
              )}
            {clientData.parcelas > 1 &&
              (clientData.contrato === "Base" ||
                clientData.contrato === "Renovacao") && (
                <strong>
                  O plano escolhido é o{" "}
                  <u className="">{clientData.validade}</u>, com vigencia até{" "}
                  {clientData.dataVigencia} <br />o valor do plano é de{" "}
                  <u>
                    R${" "}
                    {clientData.valorVenda
                      ? formatValor(clientData.valorVenda)
                      : ""}
                  </u>{" "}
                  , parcelado em {clientData.parcelas} parcela(s) de{" "}
                  <u>
                    R${" "}
                    {clientData.valorParcelado
                      ? formatValor(clientData.valorParcelado)
                      : ""}
                  </u>{" "}
                  com primeiro vencimento para o dia{" "}
                  {formatDateToBrazilian(clientData.dataVencimento)}. E suas
                  parcelas com vencimento para o dia {clientData.diaData} dos
                  meses subsequentes.
                  {clientData.renovacaoAutomatica === "sim" && (
                    <>
                      <br />
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        color="#007bff"
                        size="lg"
                      />
                      {"  "}
                      RENOVAÇÃO AUTOMATICA.{" "}
                    </>
                  )}
                  <br /> AUTORIZO QUE A EMPRESA CONTRATADA REALIZE TODA
                  ASSESSORIA PARA OTIMIZAÇÃO DO PERFIL EM MINHA PAGINA DO GOOGLE
                  MAPS, E ESTOU CIENTE DE TODAS INFORMAÇÕES PRESENTES NESTE
                  DOCUMENTO.
                </strong>
              )}
          </p>
        </div>
        <div className="boleto-container">
          <div className="boleto-logo">
            <img src={require("../../../../Assets/logo-efi.png")} alt="EFI Pay" />
          </div>
          <div className="boleto-header">
            <div className="boleto-info">
              <div className="header-boleto">
                <p className="">
                  Código do boleto: <br />
                  {clientData.boleto?.[0]?.barcode}
                </p>
                <p className="">
                  Link do boleto: <br />
                  <a href={clientData.boleto?.[0]?.billetLink}>
                    {clientData.boleto?.[0]?.billetLink}
                  </a>
                </p>
              </div>
              <div className="code-boleto">
                <p className="">
                  QrCode para pagamento:
                  {clientData.boleto?.[0]?.pix && (
                    <div className="">
                      <QRCodeSVG
                        value={clientData.boleto?.[0]?.pix}
                        size={70}
                      />
                    </div>
                  )}
                </p>
              </div>
              <p className="">
                <a href={clientData.boleto?.[0]?.link}>
                  {clientData.boleto?.[0]?.link}
                </a>
              </p>
              <p className="">
                Data de vencimento:{" "}
                {formatDateToBrazilian(clientData.dataVencimento)}
              </p>
            </div>
          </div>
        </div>

      </div>
    )
  );
};
