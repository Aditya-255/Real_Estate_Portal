import { useState, useMemo } from "react";
import { Building2 } from "lucide-react";
import PropertyFilters from "../../components/admin/properties/PropertyFilters";
import PropertyTable from "../../components/admin/properties/PropertyTable";
import PropertyPagination from "../../components/admin/properties/PropertyPagination";
import PropertyViewModal from "../../components/admin/properties/PropertyViewModal";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import { PROPERTIES_DATA  } from "../../data/propertiesData";

const ITEMS_PER_PAGE = 100;

const initialProperties = [
  {
    id: 1,
    title: "Green Valley Villa",
    subtitle: "Villa · 3 BHK · 1800 sq ft",
    owner: "Rohan Mehta",
    purpose: "SALE",
    location: "Rajkot, Kalawad Rd",
    price: "₹1.2 Cr",
    listedOn: "18 Feb 2026",
    status: "Active",
  },
  {
    id: 2,
    title: "Sky Tower Apt 4B",
    subtitle: "Apartment · 2 BHK · 950 sq ft",
    owner: "Priya Sharma",
    purpose: "RENT",
    location: "Ahmedabad, Navrangpura",
    price: "₹18,000/mo",
    listedOn: "17 Feb 2026",
    status: "Active",
  },
  {
    id: 3,
    title: "Sunrise Plot – 12",
    subtitle: "Plot · 1200 sq ft",
    owner: "Amit Patel",
    purpose: "SALE",
    location: "Surat, Vesu",
    price: "₹18 L",
    listedOn: "15 Feb 2026",
    status: "Sold",
  },
  {
    id: 4,
    title: "Blue Lake Cottage",
    subtitle: "Bungalow · 4 BHK · 2200 sq ft",
    owner: "Karan Singhvi",
    purpose: "SALE",
    location: "Vadodara, Alkapuri",
    price: "₹78 L",
    listedOn: "12 Feb 2026",
    status: "Hidden",
  },
  {
    id: 5,
    title: "Prime Commercial Space",
    subtitle: "Commercial · 3200 sq ft",
    owner: "Meena Trivedi",
    purpose: "RENT",
    location: "Ahmedabad, SG Highway",
    price: "₹55,000/mo",
    listedOn: "10 Feb 2026",
    status: "Active",
  },
  {
    id: 6,
    title: "Hill View Bungalow",
    subtitle: "Bungalow · 5 BHK · 3400 sq ft",
    owner: "Devraj Shah",
    purpose: "SALE",
    location: "Rajkot, University Rd",
    price: "₹2.4 Cr",
    listedOn: "08 Feb 2026",
    status: "Active",
  },
  {
    id: 7,
    title: "City Centre Studio",
    subtitle: "Studio · 1 BHK · 480 sq ft",
    owner: "Nisha Kapoor",
    purpose: "RENT",
    location: "Ahmedabad, CG Road",
    price: "₹12,000/mo",
    listedOn: "05 Feb 2026",
    status: "Active",
  },
];

const PropertiesPage = () => {
  const [properties, setProperties] = useState(initialProperties);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewProperty, setViewProperty] = useState(null);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.owner.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All" || p.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [properties, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (val) => { setSearch(val); setCurrentPage(1); };
  const handleFilter = (val) => { setFilter(val); setCurrentPage(1); };

  const handleToggleHide = (id) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === "Hidden" ? "Active" : "Hidden" } : p
      )
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleRestore = (id) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Active" } : p))
    );
  };

  const pageTitles = {
    dashboard: "Dashboard",
    users: "Users",
    properties: "Properties",
  };

  const [activePage, setActivePage] = useState("properties");

  return (
    <div className="flex bg-gray-50 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      
      <div className="flex-1 ml-60 flex flex-col min-h-screen">

        {/* Page Header */}
        <TopBar title={pageTitles[activePage]}/>

        <div className="px-8 py-7">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-800">All Properties</h2>
            <div className="flex items-center gap-2 bg-[#1DD1A11A] border border-[#1DD1A1]/20 text-[#1DD1A1] text-xs font-semibold px-3 py-1.5 rounded-lg">
              <Building2 size={14} />
              {filtered.length} Properties
            </div>
          </div>

          {/* Filters */}
          <PropertyFilters
            search={search}
            onSearch={handleSearch}
            filter={filter}
            onFilter={handleFilter}
          />

          {/* Table */}
          <PropertyTable
            properties={paginated}
            onView={setViewProperty}
            onToggleHide={handleToggleHide}
            onDelete={handleDelete}
            onRestore={handleRestore}
          />

          {/* Pagination */}
          {filtered.length > 0 && (
            <PropertyPagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filtered.length}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={setCurrentPage}
            />
          )}

          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
              <Building2 size={36} className="text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-400">No properties found.</p>
            </div>
          )}
        </div>

      {/* View Modal */}
      <PropertyViewModal property={viewProperty} onClose={() => setViewProperty(null)} />
      </div>
    </div>
  );
};

export default PropertiesPage;