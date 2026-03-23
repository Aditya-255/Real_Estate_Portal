import PropertyCard from "./PropertyCard";

const MyProperties = ({ properties, onEdit, onDelete }) => {
  return (
    <section className="py-12 px-6 bg-gray-50">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-2">My Properties</h2>
        <div className="w-12 h-1 bg-[#2ec4a9] mx-auto mb-3 rounded-full" />
        <p className="text-gray-400 text-sm">Manage all your listed properties</p>
      </div>

      {/* Grid */}
      {properties.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No properties listed yet.</p>
          <p className="text-sm mt-1">Click "Add Property" to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default MyProperties;