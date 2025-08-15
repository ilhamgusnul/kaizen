import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is Kaizen Digital?",
      answer:
        "Kaizen Digital is a full-service digital agency specializing in web development, app development, UI/UX design, and graphic design. We help businesses create exceptional digital experiences that drive growth and engagement.",
    },
    {
      question: "What's different about Kaizen Digital?",
      answer:
        "We combine technical expertise with creative innovation, ensuring every project not only meets technical requirements but also delivers exceptional user experiences. Our collaborative approach and attention to detail set us apart from the competition.",
    },
    {
      question: "What services does Kaizen Digital offer?",
      answer:
        "We offer comprehensive digital services including custom web development, mobile app development, UI/UX design, dashboard design, icon design, and graphic design. Each service is tailored to meet your specific business needs.",
    },
    {
      question: "How does Kaizen Digital combine creativity and technology?",
      answer:
        "Our team consists of both creative designers and technical developers who work together from project inception to completion. This integrated approach ensures that beautiful designs are backed by robust, scalable technology.",
    },
    {
      question: "Does Kaizen Digital have a special approach?",
      answer:
        "Yes, we follow a user-centered design approach combined with agile development methodologies. We prioritize understanding your business goals and user needs before creating solutions that deliver measurable results.",
    },
    {
      question: "How is the collaborative work process with Kaizen Digital?",
      answer:
        "Our collaborative process involves regular communication, milestone reviews, and iterative development. We keep you involved at every stage, ensuring the final product exceeds your expectations and meets your business objectives.",
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-dark-grey mb-6">
            Frequently Asked Questions (FAQ)
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
                              <button
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <h3 className="text-lg font-semibold text-dark-grey pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDownIcon 
                    className={`w-6 h-6 text-light-gray transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                                  <div className="px-8 pb-6">
                    <p className="text-light-gray leading-relaxed">{faq.answer}</p>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
