import { Eye, Trash2, Pencil, Shield, User } from "lucide-react";

const RoleBadge = ({ role }) => (
  <span
    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
      role === "admin"
        ? "bg-[#10AC841A] text-[#10AC84] border border-[#10AC84]/20"
        : "bg-gray-100 text-gray-500 border border-gray-200"
    }`}
  >
    {role === "admin" ? <Shield size={10} /> : <User size={10} />}
    {role === "admin" ? "Admin" : "User"}
  </span>
);

const PropertyCountBadge = ({ forSale, forRent }) => (
  <div className="flex items-center gap-1.5">
    {forSale > 0 && (
      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg bg-[#10AC841A] text-[#10AC84] border border-[#10AC84]/15">
        <span className="w-1.5 h-1.5 rounded-full bg-[#10AC84]" />
        {forSale} Sale
      </span>
    )}
    {forRent > 0 && (
      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg bg-[#F39C121A] text-[#F39C12] border border-[#F39C12]/15">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F39C12]" />
        {forRent} Rent
      </span>
    )}
    {forSale === 0 && forRent === 0 && (
      <span className="text-xs text-gray-300 font-medium">—</span>
    )}
  </div>
);

const UserTable = ({ users, onView, onEdit, onDelete }) => {
  const headers = ["#", "User", "Phone", "City", "Role", "Properties", "Registered", "Actions"];

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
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
            {users.map((u, i) => (
              <tr
                key={u.id}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/40 transition-colors"
              >
                {/* # */}
                <td className="px-5 py-4 text-sm text-gray-400 font-medium whitespace-nowrap">
                  {String(i + 1).padStart(2, "0")}
                </td>

                {/* User */}
                <td className="px-5 py-4 min-w-[180px]">            
                  <div>
                    <p className="text-sm font-bold text-gray-800">{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </div>
                </td>

                {/* Phone */}
                <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">{u.phone}</td>

                {/* City */}
                <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">{u.city}</td>

                {/* Role */}
                <td className="px-5 py-4">
                  <RoleBadge role={u.role} />
                </td>

                {/* Properties */}
                <td className="px-5 py-4">
                  <PropertyCountBadge forSale={u.propertiesForSale} forRent={u.propertiesForRent} />
                </td>

                {/* Registered */}
                <td className="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">{u.registered}</td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(u)}
                      className="inline-flex items-center gap-1.5 bg-[#1DD1A11A] text-[#1DD1A1] border border-[#1DD1A1]/20 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#1DD1A1] hover:text-white transition-colors duration-150"
                    >
                      <Eye size={12} />
                      View
                    </button>
                    <button
                      onClick={() => onEdit(u)}
                      className="p-1.5 bg-[#10AC841A] text-[#10AC84] border border-[#10AC84]/20 rounded-lg hover:bg-[#10AC84] hover:text-white transition-colors duration-150"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => onDelete(u.id)}
                      className="p-1.5 bg-red-50 text-red-400 border border-red-100 rounded-lg hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors duration-150"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;