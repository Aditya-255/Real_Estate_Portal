import { Users, Building2, CheckCircle, Tag } from "lucide-react";
const StatsCards = ({ stats, loading = false }) => {
  const statCards = [
    {
      label: "Total Users",
      value: stats?.total_users ?? 0,
      icon: <Users size={22} className="text-white" />,
      iconBg: "bg-[#10AC84]",
    },
    {
      label: "Total Properties",
      value: stats?.total_properties ?? 0,
      icon: <Building2 size={22} className="text-white" />,
      iconBg: "bg-[#3B82F6]",
    },
    {
      label: "Active Listings",
      value: stats?.active_listings ?? 0,
      icon: <CheckCircle size={22} className="text-white" />,
      iconBg: "bg-[#10AC84]",
    },
    {
      label: "Sold Properties",
      value: stats?.sold_properties ?? 0,
      icon: <Tag size={22} className="text-white" />,
      iconBg: "bg-[#EF4444]",
    },
  ];

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {statCards.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow duration-200"
        >
          <div className={`${stat.iconBg} p-3 rounded-xl`}>{stat.icon}</div>
          <div>
            <p className="text-xs text-gray-500 mb-0.5">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800">{loading ? "..." : stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;