import { Building2, ArrowRight } from "lucide-react";
import { PROPERTIES_DATA } from "../../../data/propertiesData"


// const properties = [
//   { title: "Green Valley Villa", purpose: "SALE", price: "₹1.2 Cr", status: "Active" },
//   { title: "Sky Tower Apt 4B", purpose: "RENT", price: "₹18,000/mo", status: "Active" },
//   { title: "Sunrise Plot – 12", purpose: "SALE", price: "₹18 L", status: "Active" },
//   { title: "Blue Lake Cottage", purpose: "SALE", price: "₹78 L", status: "Sold" },
//   { title: "Prime Commercial", purpose: "RENT", price: "₹55,000/mo", status: "Active" },
// ];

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

const RecentProperties = () => {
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
          {PROPERTIES_DATA.map((p, i) => (
            <tr
              key={i}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
            >
              <td className="py-3.5 text-sm text-gray-700 font-medium">
                {/* {p.title} */}
                {p.title.length > 20 ? p.title.slice(0, 20) + "..." : p.title}
              </td>
              <td className="py-3.5">
                <PurposeBadge type={p.listingType} />
              </td>
              <td className="py-3.5 text-sm text-gray-600">₹ {p.price.toLocaleString("en-IN")}</td>
              <td className="py-3.5 text-center">
                <StatusBadge status={p.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentProperties;