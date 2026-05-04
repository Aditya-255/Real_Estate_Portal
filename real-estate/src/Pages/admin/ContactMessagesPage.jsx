import { useEffect, useMemo, useState } from "react";
import { Mail, Eye } from "lucide-react";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import ContactViewModal from "../../components/admin/contact/ContactViewModal";

const ITEMS_PER_PAGE = 100;
const pageTitles = {
    "/contact-messages": "Contact Messages",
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

const ContactMessagesPage = () => {
    const [messages, setMessages] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState("");
    const [viewMessage, setViewMessage] = useState(null);

    useEffect(() => {
        const fetchMessages = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setFetchError("Please login as admin to view messages.");
                setLoading(false);
                return;
            }

            try {
                setFetchError("");
                const response = await fetch("http://localhost:5000/api/contact/admin", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await parseApiPayload(response);

                if (!response.ok) {
                    setFetchError(data?.message || "Failed to fetch messages.");
                    setMessages([]);
                    return;
                }

                setMessages(Array.isArray(data.contacts) ? data.contacts : []);
            } catch (error) {
                setFetchError(`Network error while loading messages. ${error.message}`);
                console.error("Error fetching messages:", error);
                setMessages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, []);

    const filtered = useMemo(() => {
        return messages.filter((m) => {
            const matchesSearch =
                (m.first_name || "").toLowerCase().includes(search.toLowerCase()) ||
                (m.last_name || "").toLowerCase().includes(search.toLowerCase()) ||
                (m.email || "").toLowerCase().includes(search.toLowerCase()) ||
                (m.subject || "").toLowerCase().includes(search.toLowerCase());
            return matchesSearch;
        });
    }, [messages, search]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    const paginated = filtered.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const [activePage] = useState("/contact-messages");

    return (
        <div className="flex bg-gray-50 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Sidebar activePage={activePage}/>

            <div className="flex flex-1 ml-60 flex-col min-h-screen">
                <TopBar title={pageTitles[activePage]} />

                <div className="px-8 py-7">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">Contact Messages</h2>
                            <p className="text-xs text-gray-400 mt-0.5">
                                Submissions from the Contact Us form
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-[#1DD1A11A] border border-[#1DD1A1]/20 text-[#1DD1A1] text-xs font-semibold px-3 py-1.5 rounded-lg">
                                <Mail size={14} />
                                {filtered.length} Messages
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="Search by name, email, or subject..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                            className="flex-1 bg-gray-50 text-sm border-none focus:ring-2 focus:ring-[#1DD1A1]/20 rounded-xl px-4 py-2.5"
                        />
                    </div>

                    {loading && (
                        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center mt-2">
                            <p className="text-sm text-gray-400">Loading messages...</p>
                        </div>
                    )}

                    {!loading && fetchError && (
                        <div className="bg-white rounded-2xl border border-red-100 py-16 text-center mt-2">
                            <p className="text-sm text-red-500">{fetchError}</p>
                        </div>
                    )}

                    {!loading && !fetchError && filtered.length > 0 && (
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm whitespace-nowrap">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium">
                                            <th className="px-6 py-4">Name</th>
                                            <th className="px-6 py-4">Email</th>
                                            <th className="px-6 py-4">Phone</th>
                                            <th className="px-6 py-4">Subject</th>
                                            <th className="px-6 py-4">Message</th>
                                            <th className="px-6 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {paginated.map((msg, i) => (
                                            <tr key={msg.id || i} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-900">{msg.first_name} {msg.last_name}</td>
                                                <td className="px-6 py-4 text-gray-600">{msg.email}</td>
                                                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">{msg.phone || "-"}</td>
                                                <td className="px-6 py-4 text-gray-600">{msg.subject}</td>
                                                <td className="px-6 py-4 text-gray-600 whitespace-normal min-w-[250px] max-w-[400px]">
                                                    <div className="line-clamp-2">{msg.message}</div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => setViewMessage(msg)}
                                                        className="inline-flex items-center gap-1.5 bg-[#1DD1A11A] text-[#1DD1A1] border border-[#1DD1A1]/20 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#1DD1A1] hover:text-white transition-colors duration-150"
                                                        title="View Details"
                                                    >
                                                        <Eye size={12} />
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {!loading && !fetchError && filtered.length === 0 && (
                        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center mt-2">
                            <Mail size={36} className="text-gray-200 mx-auto mb-3" />
                            <p className="text-sm text-gray-400">No messages found.</p>
                        </div>
                    )}
                </div>
                <ContactViewModal message={viewMessage} onClose={() => setViewMessage(null)} />
            </div>
        </div>
    );
};

export default ContactMessagesPage;
