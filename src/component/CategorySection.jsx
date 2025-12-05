import { motion } from "motion/react";
import { Link } from "react-router";

const categories = [
  {
    name: "Pets",
    icon: "🐶",
    description: "Find your perfect furry companion",
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-500/10 hover:bg-amber-500/20",
  },
  {
    name: "Food",
    icon: "🍖",
    description: "Premium nutrition for your pets",
    color: "from-red-400 to-rose-500",
    bgColor: "bg-rose-500/10 hover:bg-rose-500/20",
  },
  {
    name: "Accessories",
    icon: "🧸",
    description: "Toys, beds, collars & more",
    color: "from-purple-400 to-indigo-500",
    bgColor: "bg-purple-500/10 hover:bg-purple-500/20",
  },
  {
    name: "Care Products",
    icon: "💊",
    description: "Health & grooming essentials",
    color: "from-emerald-400 to-teal-500",
    bgColor: "bg-emerald-500/10 hover:bg-emerald-500/20",
  },
];

const CategorySection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            🛒 Browse Categories
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            What Are You Looking For?
          </h2>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            Explore our wide range of pets and pet supplies
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div key={category.name} variants={cardVariants}>
              <Link
                to={`/category/${category.name}`}
                className={`group block ${category.bgColor} rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-base-content/10 backdrop-blur-sm h-full`}
              >
                <div
                  className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-base-content mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-base-content/60 line-clamp-1">
                  {category.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse Now
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
