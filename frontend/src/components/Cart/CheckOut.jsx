import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PaypalButton from "./PaypalButton";
import { useDispatch, useSelector } from "react-redux";
import { createCheckout } from "../../redux/slices/checkOutSlice";
import axios from "axios";

const CheckOut = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cart, loading, error } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [checkOutId, setCheckOutId] = useState(null);

  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  // =========================
  // FIXED REDIRECT LOGIC
  // =========================
  useEffect(() => {
    if (loading) return; // ⛔ wait until cart is loaded from backend

    if (!cart?.products?.length) {
      navigate("/checkout");
    }
  }, [cart, loading, navigate]);

  // =========================
  // CREATE CHECKOUT
  // =========================
  const handleCreateCheckout = async (e) => {
    e.preventDefault();

    if (cart && cart.products.length > 0) {
      const res = await dispatch(
        createCheckout({
          checkoutItems: cart.products,
          shippingAddress,
          paymentMethod: "Paypal",
          totalPrice: cart.totalPrice,
        })
      );

      if (res.payload && res.payload._id) {
        setCheckOutId(res.payload._id);
      }
    }
  };

  // =========================
  // PAYMENT SUCCESS
  // =========================
  const handlePaymentSuccess = async (details) => {
    try {
      console.log("CHECKOUT ID 👉", checkOutId);
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkOutId}/pay`,
        {
          paymentStatus: "paid",
          paymentDetails: details,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      await handleFinalizeCheckout(checkOutId);
    } catch (error) {
      console.error("Payment Error:", error);
    }
  };

  // =========================
  // FINALIZE CHECKOUT
  // =========================
  const handleFinalizeCheckout = async (checkOutId) => {
    try {
      await axios.post(
        `${
          import.meta.env.VITE_BACKEND_URL
        }/api/checkout/${checkOutId}/finalize`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      navigate("/order-conformation");
    } catch (error) {
      console.error("Finalize Checkout Error:", error);
    }
  };

  // =========================
  // UI STATES
  // =========================
  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!cart || !cart.products || cart.products.length === 0) {
    return <p>Your Cart is empty</p>;
  }

  // =========================
  // MAIN UI
  // =========================
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter">
      {/* LEFT SECTION */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl uppercase mb-6">Checkout</h2>

        <form onSubmit={handleCreateCheckout}>
          {/* CONTACT */}
          <h3 className="text-lg mb-4">Contact Details</h3>

          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              value={user ? user.email : ""}
              className="w-full p-2 border rounded"
              disabled
            />
          </div>

          {/* DELIVERY */}
          <h3 className="text-lg mb-4">Delivery</h3>

          <div className="mb-4 grid lg:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={shippingAddress.firstName}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  firstName: e.target.value,
                })
              }
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              value={shippingAddress.lastName}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  lastName: e.target.value,
                })
              }
              className="w-full p-2 border rounded"
              required
            />
          </div>

          <input
            type="text"
            placeholder="Address"
            value={shippingAddress.address}
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                address: e.target.value,
              })
            }
            className="w-full p-2 border rounded mb-4"
            required
          />

          <div className="mb-4 grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="City"
              value={shippingAddress.city}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, city: e.target.value })
              }
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="text"
              placeholder="Postal Code"
              value={shippingAddress.postalCode}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  postalCode: e.target.value,
                })
              }
              className="w-full p-2 border rounded"
              required
            />
          </div>

          <input
            type="text"
            placeholder="Country"
            value={shippingAddress.country}
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                country: e.target.value,
              })
            }
            className="w-full p-2 border rounded mb-4"
            required
          />

          <input
            type="text"
            placeholder="Phone"
            value={shippingAddress.phone}
            onChange={(e) =>
              setShippingAddress({ ...shippingAddress, phone: e.target.value })
            }
            className="w-full p-2 border rounded mb-4"
            required
          />

          {/* PAYMENT */}
          <div className="mt-6">
            {!checkOutId ? (
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded"
              >
                Continue Payment
              </button>
            ) : (
              <PaypalButton
                amount={cart.totalPrice}
                onSuccess={handlePaymentSuccess}
                onError={(err) => {
                  console.error(err);
                  alert("Payment failed");
                }}
              />
            )}
          </div>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg mb-4">Order Summary</h3>

        {cart.products.map((product, index) => (
          <div key={index} className="flex justify-between py-2 border-b">
            <div className="flex gap-4">
              <img src={product.image} className="w-16 h-20 object-cover" />
              <div>
                <p>{product.name}</p>
                <p className="text-sm text-gray-500">Qty: {product.quantity}</p>
              </div>
            </div>

            <p>${(product.price * product.quantity).toLocaleString()}</p>
          </div>
        ))}

        <div className="mt-4 flex justify-between">
          <p>Total</p>
          <p>${cart.totalPrice?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
