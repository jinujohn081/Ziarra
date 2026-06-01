import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchuserOrders } from "../redux/slices/orderSlice";
import { useDispatch, useSelector } from "react-redux";

const MyOrders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { orders, loading, error } = useSelector((state) => state.orders);
  const { user } = useSelector((state) => state.auth);

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(fetchuserOrders());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // FILTER ORDERS
  const filteredOrders = orders.filter((order) => {
    if (filter === "paid") return order.isPaid;
    if (filter === "unpaid") return !order.isPaid;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">My Orders</h2>

      {/* FILTER BUTTONS */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${
            filter === "all" ? "bg-gray-800 text-white" : "bg-gray-200"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("paid")}
          className={`px-3 py-1 rounded ${
            filter === "paid" ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          Paid
        </button>

        <button
          onClick={() => setFilter("unpaid")}
          className={`px-3 py-1 rounded ${
            filter === "unpaid" ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          Unpaid
        </button>
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="min-w-full text-left text-gray-500 table-auto">
          {/* HEADER */}
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Products</th>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order._id}
                onClick={() => handleRowClick(order._id)}
                className={`border-b hover:bg-gray-50 cursor-pointer ${
                  !order.isPaid ? "bg-red-50" : ""
                }`}
              >
                {/* USER */}
                <td className="px-4 py-3 font-medium text-gray-900">
                  {user?.name}
                </td>

                {/* PRODUCTS */}
                <td className="px-4 py-3">
                  <div className="flex gap-2 flex-wrap items-center">
                    {order.orderItems.map((item, index) => (
                      <img
                        key={index}
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ))}
                  </div>

                  <div className="text-sm mt-1">
                    {order.orderItems.map((item) => item.name).join(", ")}
                  </div>
                </td>

                {/* ORDER ID */}
                <td className="px-4 py-3 font-medium text-gray-900">
                  {order._id}
                </td>

                {/* DATE */}
                <td className="px-4 py-3">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>

                {/* QUANTITY */}
                <td className="px-4 py-3">
                  {order.orderItems.reduce(
                    (acc, item) => acc + (item.quantity || 1),
                    0
                  )}
                </td>

                {/* PRICE */}
                <td className="px-4 py-3">${order.totalPrice}</td>

                {/* STATUS */}
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      order.isPaid
                        ? "bg-green-900 text-white"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Unpaid"}
                  </span>
                </td>
              </tr>
            ))}

            {/* EMPTY STATE */}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-gray-500">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrders;
