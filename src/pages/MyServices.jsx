import axios from "axios";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const MyServices = () => {
  const [myServices, setmyServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetch(
      `https://a10-petmart-backend.vercel.app/my-services?email=${user?.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        setmyServices(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Listing?",
      text: "Are you sure you want to delete this listing?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, keep it",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`https://a10-petmart-backend.vercel.app/delete/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              const filterData = myServices.filter(
                (service) => service._id != id
              );
              setmyServices(filterData);
              toast.success("Deleted successfully!");
            } else {
              toast.error("Something went wrong. Please try again.");
            }
          })
          .catch(() => {
            toast.error("Failed to delete");
          });
      }
    });
  };

  return (
    <div className="min-h-screen bg-base-100 py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
      <title>My Listings | PawMart</title>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            📋 My Listings
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            My Services
          </h1>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-xl mx-auto">
            Manage your listed pets, products and services
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : myServices.length === 0 ? (
          <div className="text-center py-12 text-base-content/60">
            <span className="text-6xl block mb-4">📋</span>
            <p className="text-lg font-medium">No listings found</p>
            <p className="text-sm mt-2">Start by adding your first listing!</p>
            <Link to="/add-services" className="btn btn-primary btn-sm mt-4">
              Add Listing
            </Link>
          </div>
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {myServices.map((service) => (
                <div
                  key={service._id}
                  className="card bg-base-200/30 shadow-lg rounded-xl border border-base-content/10 p-4"
                >
                  <div className="flex gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-16 w-16">
                        <img src={service?.image} alt={service?.name} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate">{service?.name}</h3>
                      <p className="text-sm text-base-content/60">
                        📍 {service?.location}
                      </p>
                      <p className="text-primary font-semibold">
                        ${service?.price}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-base-content/70 mt-3 line-clamp-2">
                    {service?.description}
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Link
                      to={`/update-services/${service?._id}`}
                      className="btn btn-primary btn-sm flex-1"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(service?._id)}
                      className="btn btn-error btn-sm flex-1"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block card bg-base-200/30 shadow-xl rounded-2xl border border-base-content/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="bg-primary/10">
                    <tr>
                      <th className="text-base-content">Name</th>
                      <th className="text-base-content">Description</th>
                      <th className="text-base-content">Price</th>
                      <th className="text-base-content">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myServices.map((service) => (
                      <tr key={service._id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="mask mask-squircle h-12 w-12">
                                <img src={service?.image} alt={service?.name} />
                              </div>
                            </div>
                            <div>
                              <div className="font-bold">{service?.name}</div>
                              <div className="text-sm opacity-50">
                                {service?.location}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <p className="line-clamp-2 max-w-xs text-sm">
                            {service?.description}
                          </p>
                        </td>
                        <td className="font-semibold">${service?.price}</td>
                        <td>
                          <div className="flex gap-2">
                            <Link to={`/update-services/${service?._id}`}>
                              <button className="btn btn-primary btn-xs hover:scale-110 transition-transform">
                                Edit
                              </button>
                            </Link>
                            <button
                              onClick={() => handleDelete(service?._id)}
                              className="btn btn-error btn-xs hover:scale-110 transition-transform"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyServices;
