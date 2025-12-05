import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

const CategoryProducts = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(
      `https://a10-petmart-backend.vercel.app/services?category=${categoryName}`
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [categoryName]);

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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Pets":
        return "🐶";
      case "Food":
        return "🍖";
      case "Accessories":
        return "🧸";
      case "Care Products":
        return "💊";
      default:
        return "🐾";
    }
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-10 sm:py-12 md:py-16 bg-base-100 min-h-screen">
      <title>{categoryName} | PawMart</title>
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-sm breadcrumbs mb-6">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services">Pets & Supplies</Link>
            </li>
            <li className="text-primary font-medium">{categoryName}</li>
          </ul>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-2xl mb-4">
            <span className="text-4xl">{getCategoryIcon(categoryName)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            {categoryName}
          </h1>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-2xl mx-auto">
            {categoryName === "Pets"
              ? "Find your perfect furry companion for adoption"
              : `Browse our collection of ${categoryName.toLowerCase()}`}
          </p>
        </motion.div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">📭</span>
            <h3 className="text-xl font-bold mb-2">No listings found</h3>
            <p className="text-base-content/60 mb-6">
              There are no {categoryName.toLowerCase()} listings available right
              now.
            </p>
            <Link to="/services" className="btn btn-primary">
              Browse All Listings
            </Link>
          </div>
        ) : (
          <>
            <p className="text-base-content/60 mb-6">
              Showing {products.length} result{products.length !== 1 ? "s" : ""}
            </p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {products.map((product) => (
                <motion.div
                  key={product._id}
                  variants={cardVariants}
                  className="group card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-base-200 rounded-2xl"
                >
                  <figure className="relative overflow-hidden">
                    <img
                      className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
                      src={product?.image}
                      alt={product?.name}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="badge badge-primary badge-sm shadow">
                        {product?.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 bg-base-100/90 backdrop-blur-sm text-primary px-2.5 py-1 rounded-full text-sm font-bold shadow">
                      {product?.category === "Pets"
                        ? "Free for Adoption"
                        : `$${product?.price}`}
                    </div>
                  </figure>

                  <div className="card-body p-4 sm:p-5">
                    <h2 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                      {product?.name}
                    </h2>

                    <p className="text-sm text-base-content/60 line-clamp-2">
                      {product?.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-base-content/50 mt-2">
                      <span className="flex items-center gap-1">
                        📅 {product?.date}
                      </span>
                      <span className="flex items-center gap-1 truncate max-w-[120px]">
                        📍 {product?.location}
                      </span>
                    </div>

                    <div className="mt-4 pt-4 border-t border-base-200">
                      <Link
                        to={`/details/${product?._id}`}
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

export default CategoryProducts;
