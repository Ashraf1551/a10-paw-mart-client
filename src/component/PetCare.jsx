const tipsData = [
  {
    id: 1,
    title: "Keep Your Pet Warm Indoors",
    description:
      "As temperatures drop, ensure your pet stays cozy indoors. Provide soft blankets, warm bedding, and avoid exposing them to cold floors for long periods.",
    icon: "❄️",
    bgColor: "bg-info/20",
  },
  {
    id: 2,
    title: "Moisturize Paws Regularly",
    description:
      "Cold weather can cause cracked paws. Apply pet-safe balms to keep them moisturized and prevent irritation from snow, salt, or ice.",
    icon: "🐾",
    bgColor: "bg-base-300",
  },
  {
    id: 3,
    title: "Limit Outdoor Time",
    description:
      "Shorter walks during extreme cold will reduce the risk of hypothermia, frostbite, and discomfort in your pets. Stay alert to their body language.",
    icon: "🧥",
    bgColor: "bg-warning/20",
  },
  {
    id: 4,
    title: "Hydrate & Maintain Nutrition",
    description:
      "Pets lose moisture faster in winter. Make sure water bowls stay full, and feed a balanced diet to support warmth and immunity.",
    icon: "💧",
    bgColor: "bg-info/20",
  },
];

const PetCare = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 bg-base-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            🐶 Pet Care Guide
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-4">
            Winter Care Tips for Pets
          </h2>
          <p className="text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            Essential tips to keep your beloved companions safe, warm, and happy
            during the cold season
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {tipsData.map((card, index) => (
            <div
              key={card.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative bg-base-100 rounded-2xl border-2 border-base-300 p-6 sm:p-8 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 opacity-30 rounded-bl-full -mr-8 -mt-8 group-hover:opacity-50 transition-opacity"></div>

              <div
                className={`relative mb-6 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-2xl text-4xl sm:text-5xl ${card.bgColor} group-hover:scale-110 transition-transform duration-300 shadow-sm`}
              >
                {card.icon}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-base-content mb-3 group-hover:text-primary transition-colors duration-300">
                {card.title}
              </h3>

              <p className="text-base-content/70 text-sm sm:text-base leading-relaxed flex-grow">
                {card.description}
              </p>

              <div className="mt-4 pt-4 border-t border-base-300">
                <button className="text-sm font-semibold text-primary hover:text-primary-focus flex items-center gap-2 group/btn">
                  Learn more
                  <span className="transform group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center bg-base-100 rounded-2xl p-6 sm:p-8 shadow-lg border border-base-300">
            <div className="text-center sm:text-left">
              <h4 className="text-xl font-bold text-base-content">
                Need personalized advice?
              </h4>
              <p className="text-base-content/70">
                Consult with our expert veterinarians today
              </p>
            </div>
            <button className="btn btn-primary btn-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap gap-2">
              💬 Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PetCare;
