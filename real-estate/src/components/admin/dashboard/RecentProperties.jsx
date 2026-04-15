import { Building2, ArrowRight } from "lucide-react";

const PurposeBadge = ({ type }) => {
  const isRent = type === "RENT";
  return (
    <span
      className={`text-xs font-semibold px-2 py-0.5 rounded ${
        isRent
          ? "text-[#F39C12] bg-[#F39C121A]"
          : "text-[#10AC84] bg-[#10AC841A]"
      }`}
    >
      {type}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const isSold = status === "Sold";
  return isSold ? (
    <span className="text-sm font-semibold text-red-500">Sold</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 bg-[#10AC841A] text-[#10AC84] text-xs font-semibold px-3 py-1 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-[#10AC84]" />
      Active
    </span>
  );
};

const mapStatus = (property) => {
  if (property?.is_hidden) return "Hidden";
  if ((property?.availability || "").toString().trim().toLowerCase() === "sold") return "Sold";
  return "Active";
};

const formatPurpose = (purposeValue) => {
  const raw = (purposeValue || "").toString().trim().toLowerCase();
  return raw.includes("rent") ? "RENT" : "SALE";
};

const formatPrice = (priceValue) => {
  if (priceValue === null || priceValue === undefined || priceValue === "") return "-";
  return Number(priceValue).toLocaleString("en-IN");
};

const RecentProperties = ({ properties = [], loading = false }) => {
  const rows = properties.slice(0, 10);

  if (loading) {
    return (
      <div
        className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-[#10AC84]" />
            <h2 className="text-base font-bold text-gray-800">Recent Properties</h2>
          </div>
        </div>
        <p className="text-sm text-gray-400">Loading recent properties...</p>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Building2 size={18} className="text-[#10AC84]" />
          <h2 className="text-base font-bold text-gray-800">Recent Properties</h2>
        </div>
        <button className="flex items-center gap-2 bg-[#1DD1A1] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#10AC84] transition-colors duration-150">
          <ArrowRight size={14} />
          View All
        </button>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            {["Title", "listingType", "Price", "Status"].map((h) => (
              <th
                key={h}
                className="text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3 text-left first:text-left last:text-center"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((p, i) => {
            const purpose = formatPurpose(p.purpose);
            const status = mapStatus(p);
            return (
            <tr
              key={p.property_id || i}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
            >
              <td className="py-3.5 text-sm text-gray-700 font-medium">
                {(p.title || "").length > 20 ? `${p.title.slice(0, 20)}...` : (p.title || "-")}
              </td>
              <td className="py-3.5">
                <PurposeBadge type={purpose} />
              </td>
              <td className="py-3.5 text-sm text-gray-600">₹ {formatPrice(p.price)}</td>
              <td className="py-3.5 text-center">
                <StatusBadge status={status} />
              </td>
            </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="py-5 text-sm text-gray-400 text-center">
                No recent properties found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RecentProperties;