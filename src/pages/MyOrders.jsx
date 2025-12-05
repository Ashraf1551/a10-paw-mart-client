import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(
          `https://a10-petmart-backend.vercel.app/orders?email=${user.email}`
        )
        .then((res) => {
          setMyOrders(res.data);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    }
  }, [user?.email]);

  const handleCancel = (id) => {
    Swal.fire({
      title: "Cancel Order?",
      text: "Are you sure you want to cancel this order?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`https://a10-petmart-backend.vercel.app/orders/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              const filteredOrders = myOrders.filter(
                (order) => order._id !== id
              );
              setMyOrders(filteredOrders);
              toast.success("Order cancelled successfully!");
            } else {
              toast.error("Something went wrong. Please try again.");
            }
          })
          .catch(() => {
            toast.error("Failed to cancel order");
          });
      }
    });
  };

  const handleDownloadReport = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.setTextColor(87, 13, 248);
    doc.text("PawMart - My Orders Report", 14, 22);

    // User info
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`User: ${user?.displayName || "N/A"}`, 14, 32);
    doc.text(`Email: ${user?.email || "N/A"}`, 14, 40);
    doc.text(`Generated: ${new Date().toLocaleDateString("en-BD")}`, 14, 48);

    // Table
    const tableColumn = [
      "#",
      "Product",
      "Price",
      "Qty",
      "Phone",
      "Address",
      "Date",
    ];
    const tableRows = [];

    myOrders.forEach((order, index) => {
      const orderData = [
        index + 1,
        order.productName || "N/A",
        `$${order.price ?? 0}`,
        order.quantity || 1,
        order.phone || "N/A",
        order.address || "N/A",
        order.date ? new Date(order.date).toLocaleDateString("en-BD") : "N/A",
      ];
      tableRows.push(orderData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 55,
      theme: "striped",
      headStyles: {
        fillColor: [87, 13, 248],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 255],
      },
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setTextColor(150);
      doc.text(
        `Page ${i} of ${pageCount} - PawMart © ${new Date().getFullYear()}`,
        14,
        doc.internal.pageSize.height - 10
      );
    }

    doc.save(`PawMart_Orders_${user?.displayName || "User"}.pdf`);
    toast.success("Report downloaded successfully!");
  };

  return (
    <div className="min-h-screen bg-base-100 py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
      <title>My Orders | PawMart</title>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            🛒 My Orders
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            My Orders
          </h1>
          <p className="mt-4 text-base-content/70 text-base sm:text-lg max-w-xl mx-auto">
            Track and manage your orders
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : myOrders.length === 0 ? (
          <div className="text-center py-12 text-base-content/60">
            <span className="text-6xl block mb-4">📭</span>
            <p className="text-lg font-medium">No orders found</p>
            <p className="text-sm mt-2">
              Start shopping to see your orders here!
            </p>
          </div>
        ) : (
          <>
            {/* Download Report Button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={handleDownloadReport}
                className="btn btn-primary btn-sm gap-2"
              >
                <span>📄</span>
                <span className="hidden sm:inline">Download</span> Report
              </button>
            </div>

            {/* Mobile Card View */}
            <div className="grid grid-cols-1 gap-4 lg:hidden">
              {myOrders.map((order, index) => (
                <div
                  key={order._id}
                  className="card bg-base-200/30 shadow-lg rounded-xl border border-base-content/10 p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="badge badge-primary badge-sm">
                        #{index + 1}
                      </span>
                      <h3 className="font-bold mt-1">{order?.productName}</h3>
                    </div>
                    <span className="text-primary font-bold">
                      ${order?.price ?? 0}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-base-content/70">
                    <div className="flex justify-between">
                      <span>Quantity:</span>
                      <span className="font-medium text-base-content">
                        {order?.quantity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Phone:</span>
                      <span className="font-medium text-base-content">
                        {order?.phone}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span className="font-medium text-base-content">
                        {new Date(order?.date).toLocaleString("en-BD", {
                          timeZone: "Asia/Dhaka",
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div>
                      <span className="block mb-1">Address:</span>
                      <span className="text-base-content">
                        {order?.address}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCancel(order._id)}
                    className="btn btn-error btn-sm w-full mt-4"
                  >
                    Cancel Order
                  </button>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block card bg-base-200/30 shadow-xl rounded-2xl border border-base-content/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="bg-primary/10">
                    <tr>
                      <th className="text-base-content">#</th>
                      <th className="text-base-content">Product</th>
                      <th className="text-base-content">Buyer</th>
                      <th className="text-base-content">Price</th>
                      <th className="text-base-content">Qty</th>
                      <th className="text-base-content">Phone</th>
                      <th className="text-base-content">Address</th>
                      <th className="text-base-content">Date</th>
                      <th className="text-base-content">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myOrders.map((order, index) => (
                      <tr key={order._id} className="hover:bg-base-content/5">
                        <td className="font-medium">{index + 1}</td>
                        <td>
                          <div className="font-bold">{order?.productName}</div>
                        </td>
                        <td className="text-sm">
                          {order?.buyerName || user?.displayName}
                        </td>
                        <td className="font-semibold text-primary">
                          ${order?.price ?? 0}
                        </td>
                        <td>{order?.quantity}</td>
                        <td className="text-sm">{order?.phone}</td>
                        <td>
                          <p className="line-clamp-1 max-w-[150px] text-sm">
                            {order?.address}
                          </p>
                        </td>
                        <td className="text-sm text-base-content/60">
                          {new Date(order?.date).toLocaleString("en-BD", {
                            timeZone: "Asia/Dhaka",
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td>
                          <button
                            onClick={() => handleCancel(order._id)}
                            className="btn btn-error btn-xs hover:scale-105 transition-transform"
                          >
                            Cancel
                          </button>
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

export default MyOrders;
