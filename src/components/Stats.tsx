const Stats = () => {
  const stats = [
    {
      number: "120+",
      label: "Clients",
    },
    {
      number: "110+",
      label: "Reviews",
    },
    {
      number: "5+",
      label: "Years of Experience",
    },
    {
      number: "50+",
      label: "Projects Completed",
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-6xl font-bold text-royal-blue mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-light-gray font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
