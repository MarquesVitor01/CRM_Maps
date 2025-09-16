import React from "react";
import { ModalExcel } from "./ModalExcel";

interface Props {
  open: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export const FiltersModal: React.FC<Props> = ({ open, onClose, onApply }) => {
  if (!open) return null;
  return (
    <ModalExcel
      onClose={onClose}
      onApplyFilters={onApply}
      collectionName="vendas"
      sectorField="setor"
      sectorValue="vendas"
      filtersConfig={[
        { label: "Início", field: "startDate", type: "date" },
        { label: "Fim", field: "endDate", type: "date" },
        { label: "Data de Vencimento", field: "dueDate", type: "date" },
        {
          label: "Tipo de Venda",
          field: "saleType",
          type: "select",
          options: [
            { value: "Base", label: "Base" },
            { value: "Renovacao", label: "Renovação" },
            { value: "Recorencia", label: "Recorrência" },
          ],
        },
        {
          label: "Equipe",
          field: "saleEquipe",
          type: "select",
          options: [
            { value: "equipe_antiga", label: "Equipe Antiga" },
            { value: "equipe_frank", label: "Equipe Frank" },
            { value: "equipe_rodrigo", label: "Equipe Rodrigo" },
          ],
        },
      ]}
    />
  );
};
