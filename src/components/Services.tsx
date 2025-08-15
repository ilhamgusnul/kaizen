import {
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ChartBarIcon,
  PaintBrushIcon,
  PhotoIcon,
  SwatchIcon,
} from "@heroicons/react/24/outline";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies and best practices.",
      icon: ComputerDesktopIcon,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Apps Development",
      description:
        "Native and cross-platform mobile applications for iOS and Android platforms.",
      icon: DevicePhoneMobileIcon,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "UI/UX Design",
      description:
        "User-centered design solutions that enhance user experience and drive engagement.",
      icon: SwatchIcon,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Dashboard Design",
      description:
        "Intuitive and powerful dashboard interfaces for data visualization and management.",
      icon: ChartBarIcon,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Icon Design",
      description:
        "Custom icon sets and visual elements that strengthen brand identity.",
      icon: PaintBrushIcon,
      color: "bg-pink-50 text-pink-600",
    },
    {
      title: "Graphic Design",
      description:
        "Creative visual solutions including branding, marketing materials, and illustrations.",
      icon: PhotoIcon,
      color: "bg-indigo-50 text-indigo-600",
    },
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl lg:text-5xl font-bold text-dark-grey mb-6">
            Our Digital Agency Services
          </h2>
          <p className="text-lg text-light-gray max-w-3xl mx-auto">
            We provide a variety of digital solutions that include responsive
            web design, app development, digital marketing strategies and more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
                            <div
                className="w-16 h-16 bg-accent-blue/10 text-accent-blue rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
              >
                <service.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-bold text-dark-grey mb-4">
                {service.title}
              </h3>
              
              <p className="text-light-gray leading-relaxed">
                {service.description}
              </p>

              {/* Mockup Preview */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-light-gray text-sm">
                    {service.title} Mockup
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
