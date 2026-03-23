import { ChevronLeft, ChevronRight } from "lucide-react";

const PropertyPagination = ({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange }) => {
  const start = (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div
      className="flex items-center justify-between px-5 py-4 border-t border-gray-100"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <p className="text-sm text-gray-400">
        Showing {start}–{end} of {totalItems} properties
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:border-[#10AC84] hover:text-[#10AC84] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${
              page === currentPage
                ? "bg-[#10AC84] text-white"
                : "border border-gray-200 text-gray-500 hover:border-[#10AC84] hover:text-[#10AC84]"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:border-[#10AC84] hover:text-[#10AC84] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default PropertyPagination;