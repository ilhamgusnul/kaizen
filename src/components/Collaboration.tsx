import { LightBulbIcon, UserGroupIcon } from "@heroicons/react/24/outline";

const Collaboration = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gray-200 relative">
                {/* Placeholder for collaboration image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <UserGroupIcon className="w-8 h-8 text-gray-500" />
                    </div>
                    <p className="text-gray-500 text-sm">
                      Team Collaboration Image
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
                        <h2 className="text-3xl lg:text-5xl font-bold text-dark-grey leading-tight">
              Collaborate with Our Creative Team
            </h2>
            
            <p className="text-lg text-light-gray leading-relaxed">
              Through each collaboration, we build unique solutions, explore the
              full potential of each concept.
            </p>

            {/* Highlight Boxes */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <LightBulbIcon className="w-6 h-6 text-accent-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark-grey mb-2">
                      Thoughtful Planning
                    </h3>
                    <p className="text-light-gray leading-relaxed">
                      We carefully analyze your requirements and create
                      comprehensive strategies that align with your business
                      goals and target audience.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <UserGroupIcon className="w-6 h-6 text-accent-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark-grey mb-2">
                      Creative Team
                    </h3>
                    <p className="text-light-gray leading-relaxed">
                      Our experienced team of designers, developers, and
                      strategists work together to bring your vision to life
                      with creativity and precision.
                    </p>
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

export default Collaboration;
