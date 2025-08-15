import { PlayIcon } from "@heroicons/react/24/solid";

const Hero = () => {
  return (
    <section id="home" className="section-padding pt-32 lg:pt-40">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in-up">
            <h1 className="text-4xl lg:text-6xl font-bold text-dark-grey leading-tight">
              Crafting Digital Excellence with Creative Ingenuity
            </h1>

            <p className="text-lg lg:text-xl text-light-gray leading-relaxed">
              We craft superior digital experiences woven with innovation and
              creative imagination.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">Let&apos;s Talk</button>
              <button className="btn-secondary">View Portfolio</button>
            </div>

            {/* Reviews Badge */}
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-400 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="text-sm text-light-gray">
                <span className="font-semibold">100+</span> Positive Reviews
                From Them
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-fade-in-up animation-delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gray-200 relative">
                {/* Placeholder for team image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-gray-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">
                      Team Collaboration Image
                    </p>
                  </div>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <PlayIcon className="w-6 h-6 text-black ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
