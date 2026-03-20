const stats = [
  { value: "12,000+", label: "Properties Listed" },
  { value: "8,500+", label: "Happy Users" },
  { value: "15+", label: "Years in Market" },
  { value: "50+", label: "Cities Covered" },
];

export default function StatsSection() {
  return (
    <section className="bg-[#10AC84] py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <div key={i}>
            <p
              style={{ fontFamily: "'DM Sans', serif", fontWeight: 700 }}
              className="text-white text-4xl md:text-5xl mb-2"
            >
              {stat.value}
            </p>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-teal-100 text-sm tracking-wide"
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}