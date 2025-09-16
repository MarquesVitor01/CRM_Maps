import React, { useState, useEffect } from "react";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Select from "react-select";
import { db } from "../../../global/Config/firebase/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";

interface Option {
  value: string;
  label: string;
}

interface FilterOption {
  label: string;
  field: string;
  type: "select" | "date";
  options?: Option[];
}

interface ModalExcelProps {
  onClose: () => void;
  onApplyFilters: (filters: Record<string, any>) => void;
  collectionName: string;
  sectorField?: string;
  sectorValue?: string;
  filtersConfig: FilterOption[];
}

export const ModalExcel: React.FC<ModalExcelProps> = ({
  onClose,
  onApplyFilters,
  collectionName,
  sectorField,
  sectorValue,
  filtersConfig,
}) => {
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [dynamicOptions, setDynamicOptions] = useState<
    Record<string, Option[]>
  >({});

  useEffect(() => {
    const fetchDynamicOptions = async () => {
      const optionsState: Record<string, Option[]> = {};

      for (const filter of filtersConfig) {
        if (filter.type === "select" && !filter.options) {
          const collectionRef = collection(db, collectionName);
          let q = query(collectionRef);
          if (sectorField && sectorValue) {
            q = query(collectionRef, where(sectorField, "==", sectorValue));
          }
          const snapshot = await getDocs(q);
          const uniqueValues = new Set<string>();
          snapshot.docs.forEach((doc) => {
            const value = doc.data()[filter.field];
            if (value && !uniqueValues.has(value)) {
              uniqueValues.add(value);
            }
          });
          optionsState[filter.field] = Array.from(uniqueValues).map((v) => ({
            value: v,
            label: v,
          }));
        } else if (filter.options) {
          optionsState[filter.field] = filter.options;
        }
      }

      setDynamicOptions(optionsState);
    };

    fetchDynamicOptions();
  }, [collectionName, sectorField, sectorValue, filtersConfig]);

  useEffect(() => {
    const savedFilters = JSON.parse(
      localStorage.getItem("excelFilters") || "{}"
    );
    setFilters(savedFilters);
  }, []);

  const handleApplyFilters = () => {
    onApplyFilters(filters);
    localStorage.setItem("excelFilters", JSON.stringify(filters));
    onClose();
  };

  const handleClearFilters = () => {
    const cleared: Record<string, any> = {};
    filtersConfig.forEach((f) => (cleared[f.field] = undefined));
    setFilters(cleared);
    localStorage.removeItem("excelFilters");
  };

  return (
    <div className="modal-excel">
      <div className="box-modal-excel p-4">
        <div className="justify-content-between d-flex">
          <div>
            <h2 className="text-center">Filtros</h2>
          </div>
          <div className="">
            <button className="btn btn-danger" onClick={onClose}>
              <FontAwesomeIcon icon={faClose} />
            </button>
          </div>
        </div>

        <div className="row mt-3">
          {filtersConfig.map((filter) => {
            if (filter.type === "date") {
              return (
                <div className="col-md-6 mb-3" key={filter.field}>
                  <label className="form-label">{filter.label}</label>
                  <input
                    type="date"
                    className="form-control"
                    value={filters[filter.field] || ""}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        [filter.field]: e.target.value,
                      }))
                    }
                  />
                </div>
              );
            }

            if (filter.type === "select") {
              const options = dynamicOptions[filter.field] || [];
              return (
                <div className="col-md-6 mb-3" key={filter.field}>
                  <label className="form-label">{filter.label}</label>
                  <Select
                    options={options}
                    placeholder="Selecione"
                    isClearable
                    value={options.find(
                      (o) => o.value === filters[filter.field]
                    )}
                    onChange={(o) =>
                      setFilters((prev) => ({
                        ...prev,
                        [filter.field]: o?.value,
                      }))
                    }
                  />
                </div>
              );
            }

            return null;
          })}
        </div>

        <div className="d-flex justify-content-center mt-3">
          <button className="btn btn-primary" onClick={handleApplyFilters}>
            Aplicar Filtros
          </button>
          <button
            className="btn btn-secondary ms-3"
            onClick={handleClearFilters}
          >
            Limpar Filtros
          </button>
        </div>
      </div>
    </div>
  );
};
