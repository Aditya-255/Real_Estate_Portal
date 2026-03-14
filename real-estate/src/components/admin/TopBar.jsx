import { CircleDot } from "lucide-react";

const TopBar = ({ title }) => {
  return (
    <header
      className="h-17 py-5 bg-white border-b border-gray-100 flex items-center justify-between px-8"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      <div className="flex items-center gap-2 bg-[#10AC841A] border border-[#10AC84]/20 px-4 py-1.5 rounded-full">
        <CircleDot size={14} className="text-[#10AC84]" />
        <span className="text-sm font-semibold text-[#10AC84]">Admin</span>
      </div>
    </header>
  );
};

export default TopBar;