import { Eye, EyeOff, Trash2, RotateCcw } from "lucide-react";

const PurposeBadge = ({ type }) => (
  <span
    className={`text-xs font-semibold px-3 py-1 rounded-full ${
      type === "RENT"
        ? "text-[#F39C12] bg-[#F39C121A]"
        : "text-[#10AC84] bg-[#10AC841A]"
    }`}
  >
    {type}
  </span>
);

const StatusBadge = ({ status }) => {
  const map = {
    Active: "bg-[#10AC841A] text-[#10AC84]",
    Sold: "bg-red-50 text-red-500",
    Hidden: "bg-gray-100 text-gray-500",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${
        map[status] || map.Hidden
      }`}
    >
      {status === "Active" && (
        <span className="w-1.5 h-1.5 rounded-full bg-[#10AC84]" />
      )}
      {status === "Sold" && (
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
      )}
      {status}
    </span>
  );
};

const ActionButtons = ({ status, onView, onToggleHide, onDelete, onRestore }) => {
  const isHidden = status === "Hidden";
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* View */}
      <button
        onClick={onView}
        className="inline-flex items-center gap-1.5 bg-[#1DD1A11A] text-[#1DD1A1] border border-[#1DD1A1]/20 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#1DD1A1] hover:text-white transition-colors duration-150"
      >
        <Eye size={13} />
        View
      </button>

      {/* Hide / Restore */}
      {isHidden ? (
        <button
          onClick={onRestore}
          className="inline-flex items-center gap-1.5 bg-[#F39C121A] text-[#F39C12] border border-[#F39C12]/20 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#F39C12] hover:text-white transition-colors duration-150"
        >
          <RotateCcw size={13} />
          Restore
        </button>
      ) : (
        status !== "Sold" && (
          <button
            onClick={onToggleHide}
            className="inline-flex items-center gap-1.5 bg-[#F39C121A] text-[#F39C12] border border-[#F39C12]/20 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#F39C12] hover:text-white transition-colors duration-150"
          >
            <EyeOff size={13} />
            Hide
          </button>
        )
      )}

      {/* Delete */}
      <button
        onClick={onDelete}
        className="p-1.5 bg-red-50 text-red-400 border border-red-100 rounded-lg hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors duration-150"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
};

const PropertyTable = ({ properties, onView, onToggleHide, onDelete, onRestore }) => {
  const headers = ["#", "Property", "Owner", "Purpose", "Location", "Price", "Listed On", "Status", "Actions"];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <thead>
            <tr className="border-b border-gray-100">
              {headers.map((h) => (
                <th
                  key={h}
                  className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 py-4 text-left whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {properties.map((p, i) => (
              <tr
                key={p.id}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/40 transition-colors"
              >
                {/* # */}
                <td className="px-5 py-5 text-sm text-gray-400 font-medium whitespace-nowrap">
                  {String(i + 1).padStart(2, "0")}
                </td>

                {/* Property */}
                <td className="px-5 py-5 min-w-[180px]">
                  <p className="text-sm font-bold text-gray-800">{p.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{p.subtitle}</p>
                </td>

                {/* Owner */}
                <td className="px-5 py-5 text-sm text-gray-600 whitespace-nowrap">{p.owner}</td>

                {/* Purpose */}
                <td className="px-5 py-5">
                  <PurposeBadge type={p.purpose} />
                </td>

                {/* Location */}
                <td className="px-5 py-5 text-sm text-gray-600 min-w-[140px]">{p.location}</td>

                {/* Price */}
                <td className="px-5 py-5 text-sm font-medium text-gray-700 whitespace-nowrap">{p.price}</td>

                {/* Listed On */}
                <td className="px-5 py-5 text-sm text-gray-500 whitespace-nowrap">{p.listedOn}</td>

                {/* Status */}
                <td className="px-5 py-5">
                  <StatusBadge status={p.status} />
                </td>

                {/* Actions */}
                <td className="px-5 py-5">
                  <ActionButtons
                    status={p.status}
                    onView={() => onView(p)}
                    onToggleHide={() => onToggleHide(p.id)}
                    onDelete={() => onDelete(p.id)}
                    onRestore={() => onRestore(p.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PropertyTable;