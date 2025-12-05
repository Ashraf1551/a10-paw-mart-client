import axios from "axios";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const ServiceDetails = () => {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  const { id } = useParams();

  const isPet = service?.category === "Pets";

  useEffect(() => {
    fetch(`https://a10-petmart-backend.vercel.app/services/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setService(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const handleOrder = (e) => {
    e.preventDefault();

    const form = e.target;
    const productName = form.productName.value;
    const price = parseInt(form.price.value);
    const buyerName = form.buyerName.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const quantity = isPet ? 1 : parseInt(form.quantity.value);
    const address = form.address.value;
    const pickupDate = form.pickupDate.value;
    const additionalNotes = form.additionalNotes.value;

    const formData = {
      productId: id,
      productName,
      buyerName,
      email,
      quantity,
      price,
      address,
      phone,
      date: pickupDate,
      additionalNotes,
    };

    axios
      .post("https://a10-petmart-backend.vercel.app/orders", formData)
      .then((res) => {
        if (res.data.acknowledged) {
          document.getElementById("booking_modal").close();
          Swal.fire({
            title: isPet ? "Adoption Request Sent! 🎉" : "Order Placed! 🎉",
            text: isPet
              ? "Your adoption request has been submitted successfully"
              : "Your order has been placed successfully",
            icon: "success",
            confirmButtonText: "Awesome!",
            confirmButtonColor: "#570df8",
          });
          e.target.reset();
        } else {
          Swal.fire({
            title: "Oops!",
            text: "Something went wrong. Please try again.",
            icon: "error",
            confirmButtonText: "OK",
            confirmButtonColor: "#570df8",
          });
        }
      })
      .catch(() => {
        toast.error("Failed to place order");
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <span className="text-5xl">🐾</span>
        <p className="text-lg text-base-content/60">Listing not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200/50 py-8 sm:py-12 px-4 sm:px-6 md:px-8">
      <title>{service?.name} | PawMart</title>
      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm text-base-content/60 hover:text-primary mb-4 transition-colors"
        >
          ← Back to Pets & Supplies
        </Link>

        {/* Image */}
        <div className="relative rounded-2xl overflow-hidden mb-6">
          <img
            className="w-full aspect-video object-cover object-center"
            src={service?.image}
            alt={service?.name}
          />
          <span className="absolute top-4 left-4 badge badge-primary">
            {service?.category}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <h1 className="text-xl sm:text-2xl font-bold">{service?.name}</h1>
            <span className="text-lg sm:text-xl font-bold text-primary whitespace-nowrap">
              {isPet ? "Free for Adoption" : `$${service?.price}`}
            </span>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-sm text-base-content/60">
            <span>📍 {service?.location}</span>
            <span>📅 {service?.date}</span>
          </div>

          {/* Description */}
          <p className="text-base-content/70 leading-relaxed">
            {service?.description}
          </p>

          {/* Provider */}
          <div className="pt-4 border-t border-base-300">
            <p className="text-sm text-base-content/60">
              Owner's Email: {service?.email}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              className="btn btn-primary flex-1"
              onClick={() =>
                document.getElementById("booking_modal").showModal()
              }
            >
              {isPet ? "🐶 Adopt Now" : "🛒 Order Now"}
            </button>
            <a
              href={`mailto:${service?.email}`}
              className="btn btn-outline flex-1"
            >
              Contact Owner
            </a>
          </div>
        </div>

        {/* Booking Modal */}
        <dialog id="booking_modal" className="modal">
          <div className="modal-box max-w-md max-h-[90vh] overflow-y-auto">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>

            <h3 className="font-bold text-lg mb-4">
              {isPet
                ? "🐾 Complete Adoption Request"
                : "🛒 Complete Your Order"}
            </h3>

            <form onSubmit={handleOrder} className="space-y-4">
              {/* Product Summary */}
              <div className="flex items-center gap-3 bg-base-200 rounded-lg p-3">
                <div className="avatar">
                  <div className="w-12 h-12 rounded-lg">
                    <img src={service?.image} alt={service?.name} />
                  </div>
                </div>
                <div className="flex-1">
                  <input
                    name="productName"
                    type="hidden"
                    defaultValue={service?.name || ""}
                  />
                  <h4 className="font-medium text-sm line-clamp-1">
                    {service?.name}
                  </h4>
                  <input
                    name="price"
                    type="hidden"
                    defaultValue={service?.price || 0}
                  />
                  <p className="text-primary font-bold">
                    {isPet ? "Free for Adoption" : `$${service?.price}`}
                  </p>
                </div>
              </div>

              {/* Hidden Product ID */}
              <input name="productId" type="hidden" defaultValue={id} />

              {/* Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label py-1">
                    <span className="label-text text-xs">Buyer Name</span>
                  </label>
                  <input
                    name="buyerName"
                    type="text"
                    defaultValue={user?.displayName || ""}
                    className="input input-bordered input-sm w-full bg-base-200"
                    readOnly
                  />
                </div>
                <div>
                  <label className="label py-1">
                    <span className="label-text text-xs">Email</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    defaultValue={user?.email || ""}
                    className="input input-bordered input-sm w-full bg-base-200"
                    readOnly
                  />
                </div>
              </div>

              {/* Contact & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label py-1">
                    <span className="label-text text-xs">Phone Number</span>
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    className="input input-bordered input-sm w-full"
                    placeholder="017xxxxxxxx"
                    required
                  />
                </div>
                <div>
                  <label className="label py-1">
                    <span className="label-text text-xs">Quantity</span>
                  </label>
                  <input
                    name="quantity"
                    type="number"
                    min="1"
                    value={isPet ? 1 : undefined}
                    defaultValue={isPet ? undefined : 1}
                    className="input input-bordered input-sm w-full"
                    readOnly={isPet}
                    required
                  />
                  {isPet && (
                    <p className="text-xs text-base-content/50 mt-1">
                      Quantity is fixed to 1 for pet adoption
                    </p>
                  )}
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="label py-1">
                  <span className="label-text text-xs">Address</span>
                </label>
                <input
                  name="address"
                  type="text"
                  className="input input-bordered input-sm w-full"
                  placeholder="Enter your full address"
                  required
                />
              </div>

              {/* Pickup Date */}
              <div>
                <label className="label py-1">
                  <span className="label-text text-xs">
                    {isPet ? "Preferred Pickup Date" : "Delivery Date"}
                  </span>
                </label>
                <input
                  name="pickupDate"
                  type="date"
                  className="input input-bordered input-sm w-full"
                  required
                />
              </div>

              {/* Additional Notes */}
              <div>
                <label className="label py-1">
                  <span className="label-text text-xs">Additional Notes</span>
                </label>
                <textarea
                  name="additionalNotes"
                  rows="2"
                  className="textarea textarea-bordered textarea-sm w-full"
                  placeholder="Any special instructions or notes..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn btn-primary flex-1">
                  {isPet ? "Submit Adoption Request" : "Confirm Order"}
                </button>
              </div>
            </form>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      </div>
    </div>
  );
};

export default ServiceDetails;
