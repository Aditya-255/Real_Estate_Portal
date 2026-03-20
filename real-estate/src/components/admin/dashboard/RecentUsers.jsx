import { Users, ArrowRight } from "lucide-react";
import { USERS_DATA } from "../../../data/userData";

const RecentUsers = () => {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-[#10AC84]" />
          <h2 className="text-base font-bold text-gray-800">Recent Users</h2>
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
            {["Name", "City", "Joined", "Properties"].map((h) => (
              <th
                key={h}
                className="text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3 text-left last:text-center"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {USERS_DATA.map((u, i) => (
            <tr
              key={i}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
            >
              <td className="py-3.5 text-sm font-semibold text-gray-800">{u.name}</td>
              <td className="py-3.5 text-sm text-gray-500">{u.city}</td>
              <td className="py-3.5 text-sm text-gray-500">{u.registered}</td>
              <td className="py-3.5 text-center">
                <span className="text-sm font-bold text-[#10AC84]">
                  {u.propertiesForSale + u.propertiesForRent}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentUsers;