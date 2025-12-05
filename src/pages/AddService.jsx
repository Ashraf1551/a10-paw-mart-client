import axios from "axios";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const AddService = () => {
  const { user } = useContext(AuthContext);
  const [category, setCategory] = useState("");

  const isPet = category === "Pets";

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const category = form.category.value;
    const price = isPet ? 0 : parseInt(form.price.value);
    const location = form.location.value;
    const description = form.description.value;
    const image = form.image.value;
    const date = form.date.value;
    const email = form.email.value;

    const formData = {
      name,
      category,
      price,
      location,
      description,
      image,
      date,
      email,
    };

    Swal.fire({
      title: "Add Listing?",
      text: "Are you sure you want to add this listing?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#570df8",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, add it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post("https://a10-petmart-backend.vercel.app/services", formData)
          .then((res) => {
            if (res.data.acknowledged) {
              toast.success("Listing added successfully!");
              e.target.reset();
              setCategory("");
            } else {
              toast.error("Something went wrong. Please try again.");
            }
          })
          .catch(() => {
            toast.error("Failed to add listing");
          });
      }
    });
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-10 sm:py-12 md:py-16 bg-base-100 min-h-screen">
      <title>Add Listing | PawMart</title>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            ➕ Add Listing
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Add New Item
          </h1>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-xl mx-auto">
            List your pet, product, or service for others to discover
          </p>
        </div>

        <div className="card bg-base-200/50 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden border border-base-content/10 backdrop-blur-sm">
          <div className="card-body p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-sm font-semibold">
                    Product / Pet Name
                  </span>
                </label>
                <input
                  type="text"
                  name="name"
                  className="input input-bordered input-sm w-full focus:input-primary"
                  placeholder="Enter name"
                />
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-sm font-semibold">
                    Category
                  </span>
                </label>
                <select
                  name="category"
                  className="select select-bordered select-sm w-full focus:select-primary"
                  required
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select a category</option>
                  <option value="Pets">Pets</option>
                  <option value="Food">Food</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Care Products">Care Products</option>
                </select>
                {isPet && (
                  <p className="text-xs text-success mt-1">
                    🐾 Pets are free for adoption!
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text text-sm font-semibold">
                      Price ($)
                    </span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    className="input input-bordered input-sm w-full focus:input-primary"
                    placeholder="0"
                    value={isPet ? 0 : undefined}
                    readOnly={isPet}
                    disabled={isPet}
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text text-sm font-semibold">
                      Location
                    </span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    className="input input-bordered input-sm w-full focus:input-primary"
                    placeholder="City, Country"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-sm font-semibold">
                    Description
                  </span>
                </label>
                <textarea
                  name="description"
                  rows="3"
                  className="textarea textarea-bordered textarea-sm w-full focus:textarea-primary text-sm"
                  placeholder="Detailed description of the item..."
                />
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-sm font-semibold">
                    Image URL
                  </span>
                </label>
                <input
                  type="url"
                  name="image"
                  className="input input-bordered input-sm w-full focus:input-primary"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text text-sm font-semibold">
                      Date (Pick Up)
                    </span>
                  </label>
                  <input
                    name="date"
                    type="date"
                    className="input input-bordered input-sm w-full focus:input-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text text-sm font-semibold">
                      Email
                    </span>
                  </label>
                  <input
                    type="email"
                    value={user?.email}
                    name="email"
                    className="input input-bordered input-sm w-full focus:input-primary bg-base-200"
                    defaultValue="user@email.com"
                    readOnly
                  />
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-base-200">
                <button type="submit" className="btn btn-primary btn-sm w-full">
                  Add Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddService;
