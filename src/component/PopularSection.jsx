import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const PopularSection = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://a10-petmart-backend.vercel.app/recent-listings")
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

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
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 bg-gradient-to-b from-base-100 to-base-200/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            🆕 Recent Listings
          </span>
          <h3 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Latest Pets & Products
          </h3>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            Discover newly added pets for adoption and fresh products from our
            community
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.slice(0, 6).map((service) => (
              <motion.div
                key={service._id}
                variants={cardVariants}
                className="group card bg-base-200/30 shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden border border-base-content/10 hover:border-primary/30 rounded-2xl"
              >
                <figure className="relative overflow-hidden">
                  <img
                    className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
                    src={service?.image}
                    alt={service?.name}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
                      {service?.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-bold border border-white/20">
                    {service?.category === "Pets"
                      ? "Free for Adoption"
                      : `$${service?.price}`}
                  </div>
                </figure>

                <div className="card-body p-4 sm:p-5">
                  <h2 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                    {service?.name}
                  </h2>

                  <p className="text-sm text-base-content/60 line-clamp-2">
                    {service?.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-base-content/50 mt-2">
                    <span className="flex items-center gap-1">
                      📅 {service?.date}
                    </span>
                    <span className="flex items-center gap-1 truncate max-w-[120px]">
                      📍 {service?.location}
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-base-content/10">
                    <Link
                      to={`/details/${service?._id}`}
                      className="btn btn-primary btn-sm w-full gap-2 group/btn"
                    >
                      See Details
                      <span className="group-hover/btn:translate-x-1 transition-transform">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="text-center mt-12">
          <Link
            to={"/services"}
            className="btn btn-outline btn-primary btn-lg hover:scale-105 transition-transform duration-300"
          >
            View All Listings
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularSection;
