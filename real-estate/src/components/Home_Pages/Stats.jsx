const stats = [
  {
    icon: (
      <svg className="w-7 h-7 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16M3 21h18M9 21V10h6v11" />
      </svg>
    ),
    value: "2,500+",
    label: "Properties Listed",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    value: "10,000+",
    label: "Happy Customers",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    value: "15+",
    label: "Years Experience",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    value: "50+",
    label: "Cities Covered",
  },
];

export default function Stats() {
  return (
    <section className="bg-gray-50 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center">
              {stat.icon}
            </div>
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-3xl font-bold text-gray-900"
            >
              {stat.value}
            </p>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }} 
              className="text-sm text-gray-500"
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}