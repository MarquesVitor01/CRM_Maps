import React from "react";
import { useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { useClientData } from "../../../../global/hooks/useClientData";

export const InfoqrMkt: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { clientData } = useClientData(id);

  return (
    clientData && (
      <div className="bonus text-center">
        <br />
        <div className="qrcode-container p-5 mt-1">
          {clientData.linkGoogle && (
            <div className="qrcode-mktservice">
              <QRCodeSVG value={clientData.linkGoogle} />
            </div>
          )}
        </div>
      </div>
    )
  );
};
