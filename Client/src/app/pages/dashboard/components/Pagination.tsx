import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";

interface PaginationProps {
  total: number;
  current: number;
  onChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  total,
  current,
  onChange,
}) => {
  if (total <= 1) return null;

  const handlePrev = () => {
    if (current > 1) onChange(current - 1);
  };

  const handleNext = () => {
    if (current < total) onChange(current + 1);
  };

  return (
    <div className="pagination">
      <button
        onClick={handlePrev}
        disabled={current === 1}
        className="p-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>

      <span className="text-sm font-medium">
        {current} - {total}
      </span>

      <button
        onClick={handleNext}
        disabled={current === total}
        className="p-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
      >
        <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </div>
  );
};
