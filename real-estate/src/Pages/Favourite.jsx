import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/explore/PropertyCard"; 


const offers = [
  {
    id: 1,
    listingType: "Sale",
    image: "/src/assets/images/offers/img1.png",
    price: 8500000,
    priceType: null,
    title: "Large 4-room apartment with a beautiful terrace",
    location: "Navrangpura, Ahmedabad",
    bhk: "4 BHK",
    bath: 3,
    sqft: "2100 sq ft",
  },
  {
    id: 2,
    listingType: "Sale",
    image: "/src/assets/images/offers/img2.png",
    price: 7200000,
    priceType: null,
    title: "Magnificent duplex in a private villa",
    location: "Satellite, Ahmedabad",
    bhk: "3 BHK",
    bath: 3,
    sqft: "1950 sq ft",
  },
  {
    id: 3,
    listingType: "Rent",
    image: "/src/assets/images/offers/img3.png",
    price: 22000,
    priceType: "/ month",
    title: "5-room design apartment with terrace & parking",
    location: "Kalawad Road, Rajkot",
    bhk: "5 BHK",
    bath: 4,
    sqft: "2600 sq ft",
  },
  {
    id: 4,
    listingType: "Rent",
    image: "/src/assets/images/offers/img4.png",
    price: 15000,
    priceType: "/ month",
    title: "Elegant private apartment near city centre",
    location: "Race Course Road, Vadodara",
    bhk: "2 BHK",
    bath: 2,
    sqft: "1100 sq ft",
  },
];


export default function Favourite() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">


        <div className="pb-4">
          <h1 className="text-2xl font-bold m-0">My Favorites</h1>
          <p className="text-[13px] text-[#636e72] m-0">
            All the properties you have marked as favorite
          </p>
        </div>

        
          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offers.map((offer) => (
              <PropertyCard key={offer.id} property={offer} /> 
            ))}
          </div>

        </div>
        
      </main>

      <Footer />
    </div>
  );
}