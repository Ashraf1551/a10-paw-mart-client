import { motion } from "motion/react";
import { Link } from "react-router";

const WhyAdopt = () => {
  const reasons = [
    {
      icon: "❤️",
      title: "Save a Life",
      description:
        "Every adoption saves a pet from shelters and gives them a second chance at happiness.",
    },
    {
      icon: "🏠",
      title: "Find True Love",
      description:
        "Adopted pets show incredible gratitude and loyalty to their new families.",
    },
    {
      icon: "💰",
      title: "Cost Effective",
      description:
        "Adoption fees are much lower than buying, and pets often come vaccinated and spayed.",
    },
    {
      icon: "🌍",
      title: "Fight Puppy Mills",
      description:
        "By adopting, you're taking a stand against unethical breeding practices.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
              🐾 Why Adopt?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Why Adopt from <span className="text-primary">PawMart</span>?
            </h2>
            <p className="text-base-content/70 text-lg mb-8 leading-relaxed">
              Choosing to adopt is one of the most rewarding decisions you can
              make. Not only do you gain a loving companion, but you also give a
              deserving pet a forever home. At PawMart, we believe every pet
              deserves love and care.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-base-200/50 rounded-xl p-4 shadow-lg border border-base-content/10 hover:shadow-xl hover:border-primary/30 transition-all"
                >
                  <span className="text-2xl mb-2 block">{reason.icon}</span>
                  <h4 className="font-bold text-base-content mb-1">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-base-content/70">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <Link
              to="/category/Pets"
              className="btn btn-primary btn-lg gap-2 hover:scale-105 transition-transform"
            >
              <span>🐶</span>
              Adopt a Pet Today
            </Link>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=800&auto=format&fit=crop"
                alt="Happy adopted pet"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-base-100/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl">
                      🐕
                    </div>
                    <div>
                      <p className="font-bold text-base-content">
                        "Adopt, Don't Shop"
                      </p>
                      <p className="text-sm text-base-content/70">
                        Give a pet a loving home today
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="hidden sm:block absolute -top-4 -right-4 sm:top-2 sm:right-2 lg:-top-4 lg:-right-4 bg-primary text-primary-content rounded-2xl p-3 sm:p-4 shadow-xl z-10"
            >
              <p className="text-2xl sm:text-3xl font-bold">500+</p>
              <p className="text-xs sm:text-sm">Pets Adopted</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyAdopt;
