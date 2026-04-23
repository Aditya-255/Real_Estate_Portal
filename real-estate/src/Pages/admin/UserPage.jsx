import { useEffect, useMemo, useState } from "react";
import { Users, UserPlus } from "lucide-react";
import UserFilters from "../../components/admin/users/UserFilters";
import UserTable from "../../components/admin/users/UserTable";
import UserPagination from "../../components/admin/users/UserPagination";
import UserViewModal from "../../components/admin/users/UserViewModal";
import UserEditModal from "../../components/admin/users/UserEditModal";
import AddAdminModal from "../../components/admin/users/AddAdminModal";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";

const ITEMS_PER_PAGE = 100;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const pageTitles = {
    "/user-page": "Users",
};  

const parseApiPayload = async (response) => {
    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return response.json();
    }

    const rawText = await response.text();
    const trimmed = rawText.trim();
    const isHtml = trimmed.startsWith("<!DOCTYPE") || trimmed.startsWith("<html");

    return {
        message: isHtml
            ? "Server returned HTML instead of JSON. Check if backend is running on port 5000."
            : trimmed,
    };
};

const formatRegisteredDate = (rawDate) => {
    if (!rawDate) return "-";
    return new Date(rawDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const mapApiUserToTableUser = (user) => ({
    id: user.user_id,
    name: user.full_name || "N/A",
    email: user.email || "-",
    phone: user.phone || "-",
    city: user.city || "-",
    role: (user.role || "user").toLowerCase(),
    propertiesForSale: Number(user.properties_for_sale || 0),
    propertiesForRent: Number(user.properties_for_rent || 0),
    registered: formatRegisteredDate(user.created_at),
});

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [viewUser, setViewUser] = useState(null);
    const [editUser, setEditUser] = useState(null);
    const [showAddAdmin, setShowAddAdmin] = useState(false);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [fetchError, setFetchError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setFetchError("Please login as admin to view users.");
                setLoadingUsers(false);
                return;
            }

            try {
                setFetchError("");
                const response = await fetch(`${API_BASE_URL}/api/auth/users`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await parseApiPayload(response);

                if (!response.ok) {
                    setFetchError(data?.message || "Failed to fetch users.");
                    setUsers([]);
                    return;
                }

                const mappedUsers = Array.isArray(data.users)
                    ? data.users.map(mapApiUserToTableUser)
                    : [];

                setUsers(mappedUsers);
            } catch (error) {
                setFetchError(`Network error while loading users. ${error.message}`);
                console.error("Error fetching users:", error);
                setUsers([]);
            } finally {
                setLoadingUsers(false);
            }
        };

        fetchUsers();
    }, []);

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

    const handleSaveEdit = async (updated) => {
        const token = localStorage.getItem("token");

        if (!token) {
            throw new Error("Please login as admin.");
        }

        const response = await fetch(`${API_BASE_URL}/api/auth/users/${updated.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                full_name: updated.name,
                email: updated.email,
                phone: updated.phone,
                city: updated.city,
                role: updated.role,
            }),
        });

        const data = await parseApiPayload(response);

        if (!response.ok) {
            throw new Error(data?.message || "Failed to update user.");
        }

        const savedUser = mapApiUserToTableUser({
            ...data.user,
            properties_for_sale: updated.propertiesForSale,
            properties_for_rent: updated.propertiesForRent,
        });

        setUsers((prev) => prev.map((u) => (u.id === savedUser.id ? savedUser : u)));
    };

    const handleDelete = async (id) => {
        const shouldDelete = window.confirm("Are you sure you want to delete this user?");

        if (!shouldDelete) return;

        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please login as admin.");
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/users/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await parseApiPayload(response);

            if (!response.ok) {
                alert(data?.message || "Failed to delete user.");
                return;
            }

            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (error) {
            alert(`Network error while deleting user. ${error.message}`);
        }
    };

    const handleAddAdmin = (newUser) => {
        setUsers((prev) => [newUser, ...prev]);
    };

    const adminCount = users.filter((u) => u.role === "admin").length;

    const [activePage] = useState("/user-page");


    return (
        <div className="flex bg-gray-50 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {/* Sidebar */}
            <Sidebar activePage={activePage}/>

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
                    {loadingUsers && (
                        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center mt-2">
                            <p className="text-sm text-gray-400">Loading users...</p>
                        </div>
                    )}

                    {!loadingUsers && fetchError && (
                        <div className="bg-white rounded-2xl border border-red-100 py-16 text-center mt-2">
                            <p className="text-sm text-red-500">{fetchError}</p>
                        </div>
                    )}

                    {!loadingUsers && !fetchError && (
                    <UserTable
                        users={paginated}
                        onView={setViewUser}
                        onEdit={setEditUser}
                        onDelete={handleDelete}
                    />
                    )}

                    {/* Pagination */}
                    {!loadingUsers && !fetchError && filtered.length > 0 && (
                        <UserPagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            totalItems={filtered.length}
                            itemsPerPage={ITEMS_PER_PAGE}
                            onPageChange={setCurrentPage}
                        />
                    )}

                    {!loadingUsers && !fetchError && filtered.length === 0 && (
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