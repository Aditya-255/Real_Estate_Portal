import { useState, useMemo } from "react";
import { Users, UserPlus, CircleDot } from "lucide-react";
import UserFilters from "../../components/admin/users/UserFilters";
import UserTable from "../../components/admin/users/UserTable";
import UserPagination from "../../components/admin/users/UserPagination";
import UserViewModal from "../../components/admin/users/UserViewModal";
import UserEditModal from "../../components/admin/users/UserEditModal";
import AddAdminModal from "../../components/admin/users/AddAdminModal";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import { USERS_DATA } from "../../data/userData";

const ITEMS_PER_PAGE = 100;
const pageTitles = {
    dashboard: "Dashboard",
    users: "Users",
    properties: "Properties",
};  

const UsersPage = () => {
    const [users, setUsers] = useState(USERS_DATA);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [viewUser, setViewUser] = useState(null);
    const [editUser, setEditUser] = useState(null);
    const [showAddAdmin, setShowAddAdmin] = useState(false);

    const filtered = useMemo(() => {
        return users.filter((u) => {
            const matchesSearch =
                u.name.toLowerCase().includes(search.toLowerCase()) ||
                u.email.toLowerCase().includes(search.toLowerCase()) ||
                u.city.toLowerCase().includes(search.toLowerCase());
            const matchesFilter =
                filter === "All" ||
                (filter === "Admin" && u.role === "admin") ||
                (filter === "User" && u.role === "user");
            return matchesSearch && matchesFilter;
        });
    }, [users, search, filter]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    const paginated = filtered.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleSearch = (val) => { setSearch(val); setCurrentPage(1); };
    const handleFilter = (val) => { setFilter(val); setCurrentPage(1); };

    const handleSaveEdit = (updated) => {
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            setUsers((prev) => prev.filter((u) => u.id !== id));
        }
    };

    const handleAddAdmin = (newUser) => {
        setUsers((prev) => [newUser, ...prev]);
    };

    const adminCount = users.filter((u) => u.role === "admin").length;

    const [activePage, setActivePage] = useState("users");


    return (
        <div className="flex bg-gray-50 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {/* Sidebar */}
            <Sidebar activePage={activePage} onNavigate={setActivePage}/>

            <div className="flex flex-1 ml-60 flex-col min-h-screen" >

                {/* Page Header */}
                <TopBar title={pageTitles[activePage]} />

                <div className="px-8 py-7">
                    {/* Section Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">Registered Users</h2>
                            <p className="text-xs text-gray-400 mt-0.5">
                                {adminCount} admin{adminCount !== 1 ? "s" : ""} · {users.length - adminCount} regular users
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Count chip */}
                            <div className="flex items-center gap-2 bg-[#1DD1A11A] border border-[#1DD1A1]/20 text-[#1DD1A1] text-xs font-semibold px-3 py-1.5 rounded-lg">
                                <Users size={14} />
                                {filtered.length} Users
                            </div>
                            {/* Add Admin Button */}
                            <button
                                onClick={() => setShowAddAdmin(true)}
                                className="inline-flex items-center gap-2 bg-[#10AC84] text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-[#0e9b75] transition-colors duration-150"
                            >
                                <UserPlus size={14} />
                                Add Admin
                            </button>
                        </div>
                    </div>

                    {/* Filters */}
                    <UserFilters
                        search={search}
                        onSearch={handleSearch}
                        filter={filter}
                        onFilter={handleFilter}
                    />

                    {/* Table */}
                    <UserTable
                        users={paginated}
                        onView={setViewUser}
                        onEdit={setEditUser}
                        onDelete={handleDelete}
                    />

                    {/* Pagination */}
                    {filtered.length > 0 && (
                        <UserPagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            totalItems={filtered.length}
                            itemsPerPage={ITEMS_PER_PAGE}
                            onPageChange={setCurrentPage}
                        />
                    )}

                    {filtered.length === 0 && (
                        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center mt-2">
                            <Users size={36} className="text-gray-200 mx-auto mb-3" />
                            <p className="text-sm text-gray-400">No users found.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            <UserViewModal user={viewUser} onClose={() => setViewUser(null)} />
            <UserEditModal user={editUser} onClose={() => setEditUser(null)} onSave={handleSaveEdit} />
            {showAddAdmin && <AddAdminModal onClose={() => setShowAddAdmin(false)} onAdd={handleAddAdmin} />}
        </div>
    );
};

export default UsersPage;