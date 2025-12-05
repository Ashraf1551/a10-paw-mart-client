import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const handleCategoryChange = (e) => {
    setLoading(true);
    setCategory(e.target.value);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (searchTerm) params.append("search", searchTerm);

    const queryString = params.toString();
    const url = `https://a10-petmart-backend.vercel.app/services${
      queryString ? `?${queryString}` : ""
    }`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [category, searchTerm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-10 sm:py-12 md:py-16 bg-base-100 min-h-screen">
      <title>Pets & Supplies | PawMart</title>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            🐾 Pets & Supplies
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            Find Your Perfect Companion
          </h1>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            Browse pets for adoption and premium pet supplies from our trusted
            community
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={handleSearch}
                className="input input-bordered w-full pl-10"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
                🔍
              </span>
            </div>
          </div>
          <select
            onChange={handleCategoryChange}
            defaultValue=""
            className="select select-bordered w-full sm:w-auto"
          >
            <option value="">All Categories</option>
            <option value="Pets">🐶 Pets</option>
            <option value="Food">🍖 Food</option>
            <option value="Accessories">🧸 Accessories</option>
            <option value="Care Products">💊 Care Products</option>
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">📭</span>
            <h3 className="text-xl font-bold mb-2">No listings found</h3>
            <p className="text-base-content/60">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <>
            <p className="text-base-content/60 mb-6">
              Showing {services.length} result{services.length !== 1 ? "s" : ""}
            </p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service) => (
                <motion.div
                  key={service._id}
                  variants={cardVariants}
                  className="group card bg-base-200/30 shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden border border-base-content/10 hover:border-primary/30 rounded-2xl"
                >
                  <figure className="relative overflow-hidden">
                    <img
                      className="w-full h-[200px] object-cover transition-transform duration-500 group-hover:scale-105"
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

                  <div className="card-body p-4">
                    <h2 className="font-bold text-base line-clamp-1 group-hover:text-primary transition-colors">
                      {service?.name}
                    </h2>

                    <p className="text-xs text-base-content/70 line-clamp-2">
                      {service?.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-base-content/50 mt-2">
                      <span className="flex items-center gap-1">
                        📅 {service?.date}
                      </span>
                      <span className="flex items-center gap-1 truncate max-w-[100px]">
                        📍 {service?.location}
                      </span>
                    </div>

                    <div className="mt-3 pt-3 border-t border-base-content/10">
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
          </>
        )}
      </div>
    </div>
  );
};

export default Services;
