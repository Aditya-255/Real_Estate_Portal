const ShowMoreButton = ({ onClick, loading }) => {
  return (
    <div className="flex justify-center mt-10">
      <button
        onClick={onClick}
        disabled={loading}
        className="px-10 py-2.5 rounded-full border border-gray-300 text-sm font-semibold font-[Poppins] text-gray-700 hover:border-[#10AC84] hover:text-[#10AC84] transition-all duration-200 active:scale-95 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Show more"}
      </button>
    </div>
  );
};

export default ShowMoreButton;