import { useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import StatsCards from "../../components/admin/dashboard/StatsCards";
import RecentProperties from "../../components/admin/dashboard/RecentProperties";
import RecentUsers from "../../components/admin/dashboard/RecentUsers";


const pageTitles = {
  dashboard: "Dashboard",
  users: "Users",
  properties: "Properties",
};

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      {/* Main content area */}
      <div className="flex-1 ml-60 flex flex-col min-h-screen">
        <TopBar title={pageTitles[activePage]} />

        <main className="flex-1 p-8">
          {activePage === "dashboard" && (
            <div className="space-y-6">
              <StatsCards />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentProperties />
                <RecentUsers />
              </div>
            </div>
          )}

          {activePage === "users" && <UsersPags />}
          {activePage === "properties" && <PropertiesPage />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;