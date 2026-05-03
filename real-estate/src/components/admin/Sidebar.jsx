import { LayoutDashboard, Users, Building2, LogOut, Home, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
const navItems = [
  { icon: <LayoutDashboard size={18} />, label: "Dashboard", key: "/admin-dashboard" },
  { icon: <Users size={18} />, label: "Users", key: "/user-page" },
  { icon: <Building2 size={18} />, label: "Properties", key: "/property-page" },
  { icon: <Mail size={18} />, label: "Messages", key: "/contact-messages" },
];

const Sidebar = ({ activePage}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className="w-60 min-h-screen bg-[#1A2E3B] flex flex-col fixed left-0 top-0 bottom-0 z-20"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 h-17 px-6 py-5 border-b border-white/10">
        <Home size={26} className="text-[#1DD1A1]" />
        <span className="text-white text-lg font-bold tracking-wide">
          Real Estate    
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-white/40 text-xs uppercase tracking-widest mb-4 px-2">
          Main Menu
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activePage === item.key;
            return (
              <li key={item.key}>
                <button
                  onClick={() => navigate(item.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-[#1DD1A11A] text-[#1DD1A1]"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className={isActive ? "text-[#1DD1A1]" : "text-white/50"}>
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="px-4 py-5 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors duration-150"
        >
          <LogOut size={18} className="text-white/50" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;