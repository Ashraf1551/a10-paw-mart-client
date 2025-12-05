import { motion } from "motion/react";

const petHeroes = [
  {
    name: "Sarah Johnson",
    role: "Pet Adopter",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    pet: "Adopted Max, a 3-year-old Golden Retriever",
    quote:
      "Adopting Max was the best decision of my life. He brings so much joy to our family every day!",
    petImage:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Michael Chen",
    role: "Foster Caregiver",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    pet: "Fostered 15+ cats in the past year",
    quote:
      "Every foster pet has a special place in my heart. Seeing them find forever homes is incredibly rewarding.",
    petImage:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Emily Rodriguez",
    role: "Rescue Volunteer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
    pet: "Works with rescued street dogs",
    quote:
      "These animals just need love and a second chance. PawMart makes it easy to connect them with caring families.",
    petImage:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "David Park",
    role: "Pet Adopter",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    pet: "Adopted Bella, a senior Beagle",
    quote:
      "Senior pets have so much love to give. Bella has been the perfect companion for our quiet home.",
    petImage:
      "https://images.unsplash.com/photo-1505628346881-b72b27e84530?q=80&w=400&auto=format&fit=crop",
  },
];

const PetHeroes = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 bg-base-200/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-semibold mb-4">
            🏆 Pet Heroes
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Meet Our <span className="text-primary">Pet Heroes</span>
          </h2>
          <p className="text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            Inspiring stories from adopters and caregivers who have made a
            difference in pets' lives
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {petHeroes.map((hero, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-base-100/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 border border-base-content/10 hover:border-primary/30 transition-all duration-300"
            >
              {/* Hero Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hero.image}
                  alt={hero.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <h3 className="text-white font-bold">{hero.name}</h3>
                  <span className="text-white/80 text-sm">{hero.role}</span>
                </div>
                {/* Pet Mini Image */}
                <div className="absolute top-3 right-3 w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-lg">
                  <img
                    src={hero.petImage}
                    alt="Pet"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
                  <span>🐾</span>
                  {hero.pet}
                </div>
                <p className="text-sm text-base-content/70 italic leading-relaxed">
                  "{hero.quote}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetHeroes;
