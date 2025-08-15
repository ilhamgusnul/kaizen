const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "ecommerce-mockup",
    },
    {
      title: "Mobile Banking App",
      category: "App Development",
      image: "banking-app-mockup",
    },
    {
      title: "Dashboard Analytics",
      category: "UI/UX Design",
      image: "dashboard-mockup",
    },
    {
      title: "Brand Identity Design",
      category: "Graphic Design",
      image: "branding-mockup",
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-dark-grey mb-6">
            Check Out Our Latest Projects
          </h2>
          <p className="text-lg text-light-gray max-w-3xl mx-auto">
            From cutting-edge designs to groundbreaking solutions, our latest
            works showcase the forefront of innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-[4/3] bg-gray-200 relative">
                  {/* Placeholder for project mockup */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors duration-300">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <svg
                          className="w-8 h-8 text-gray-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-500 text-sm">{project.image}</p>
                    </div>
                  </div>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-royal-blue/0 group-hover:bg-royal-blue/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white text-royal-blue px-4 py-2 rounded-lg font-medium">
                        View Project
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-bold text-dark-grey mb-2">
                  {project.title}
                </h3>
                <p className="text-light-gray">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
