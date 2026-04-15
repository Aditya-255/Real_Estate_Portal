import { useEffect, useState } from "react";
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
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentProperties, setRecentProperties] = useState([]);
  const [loadingRecent, setLoadingRecent] = useState(true);
  const [stats, setStats] = useState({
    total_users: 0,
    total_properties: 0,
    active_listings: 0,
    sold_properties: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoadingRecent(false);
        return;
      }

      try {
        const [usersRes, propertiesRes, statsRes] = await Promise.all([
          fetch("http://localhost:5000/api/auth/users/recent?limit=10", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("http://localhost:5000/api/property/admin/recent?limit=10", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("http://localhost:5000/api/property/admin/stats", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const [usersData, propertiesData, statsData] = await Promise.all([
          usersRes.json(),
          propertiesRes.json(),
          statsRes.json(),
        ]);

        if (usersRes.ok && Array.isArray(usersData.users)) {
          setRecentUsers(usersData.users);
        } else {
          setRecentUsers([]);
        }

        if (propertiesRes.ok && Array.isArray(propertiesData.properties)) {
          setRecentProperties(propertiesData.properties);
        } else {
          setRecentProperties([]);
        }

        if (statsRes.ok && statsData?.stats) {
          setStats({
            total_users: Number(statsData.stats.total_users || 0),
            total_properties: Number(statsData.stats.total_properties || 0),
            active_listings: Number(statsData.stats.active_listings || 0),
            sold_properties: Number(statsData.stats.sold_properties || 0),
          });
        } else {
          setStats({
            total_users: 0,
            total_properties: 0,
            active_listings: 0,
            sold_properties: 0,
          });
        }
      } catch (error) {
        setRecentUsers([]);
        setRecentProperties([]);
        setStats({
          total_users: 0,
          total_properties: 0,
          active_listings: 0,
          sold_properties: 0,
        });
      } finally {
        setLoadingRecent(false);
      }
    };

    fetchDashboardData();
  }, []);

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
              <StatsCards stats={stats} loading={loadingRecent} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentProperties properties={recentProperties} loading={loadingRecent} />
                <RecentUsers users={recentUsers} loading={loadingRecent} />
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