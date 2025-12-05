import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const UpdateService = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [service, setService] = useState();
  const navigation = useNavigate();

  useEffect(() => {
    axios
      .get(`https://a10-petmart-backend.vercel.app/services/${id}`)
      .then((res) => {
        setService(res.data);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const category = form.category.value;
    const price = parseInt(form.price.value);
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
      createdAt: service?.createdAt,
    };
    axios
      .put(`https://a10-petmart-backend.vercel.app/update/${id}`, formData)
      .then(() => {
        navigation("/my-services");
      })
      .catch(() => {});
  };

  return (
    <div>
      <title>Update Listing | PawMart</title>
      <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-10 sm:py-12 md:py-16 bg-base-100 min-h-screen">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              ✏️ Update Listing
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Update Listing
            </h1>
            <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-xl mx-auto">
              Update your pet or product listing details
            </p>
          </div>

          <div className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl overflow-hidden border border-base-200">
            <div className="card-body p-4">
              <form onSubmit={handleUpdate} className="space-y-4">
                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text text-sm font-semibold">
                      Product / Pet Name
                    </span>
                  </label>
                  <input
                    defaultValue={service?.name}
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
                    key={service?.category}
                    defaultValue={service?.category}
                    name="category"
                    className="select select-bordered select-sm w-full focus:select-primary"
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="Pets">Pets</option>
                    <option value="Food">Food</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Care Products">Care Products</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label py-1">
                      <span className="label-text text-sm font-semibold">
                        Price ($)
                      </span>
                    </label>
                    <input
                      defaultValue={service?.price}
                      type="number"
                      name="price"
                      className="input input-bordered input-sm w-full focus:input-primary"
                      placeholder="0"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label py-1">
                      <span className="label-text text-sm font-semibold">
                        Location
                      </span>
                    </label>
                    <input
                      defaultValue={service?.location}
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
                    defaultValue={service?.description}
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
                    defaultValue={service?.image}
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
                      defaultValue={service?.date}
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
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm w-full"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateService;
