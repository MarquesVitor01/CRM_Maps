import React from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  motivo: string;
  setMotivo: (v: string) => void;
  onConfirm: () => void;
}

export const ExclusionModal: React.FC<Props> = ({
  open,
  onClose,
  motivo,
  setMotivo,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-exclusao">
        <div className="modal-header">
          <h2>Excluir Item</h2>
        </div>
        <div className="form-group mb-3">
          <textarea
            className="form-control"
            placeholder="Motivo do cancelamento..."
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            rows={3}
            required
          />
        </div>

          <div className="modal-footer">
            <button onClick={onConfirm} className="planilha-btn">Confirmar</button>
            <button onClick={onClose} className="remove-btn">Cancelar</button>
          </div>
      </div>
    </div>
  );
};
