import React from "react";
import { RiDeleteBin3Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import {
  updateCartItemQuantity,
  removeFromCart,
  fetchCart,
} from "../../redux/slices/cartSlice";

const CartContents = ({ cart, userId, guestId }) => {
  const dispatch = useDispatch();

  // Handle quantity change
  const handleAddToCart = async (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta;

    if (newQuantity >= 1) {
      await dispatch(
        updateCartItemQuantity({
          productId,
          quantity: newQuantity,
          guestId,
          userId,
          size,
          color,
        })
      );

      // 🔥 IMPORTANT: force refresh cart so UI updates correctly
      dispatch(fetchCart({ userId, guestId }));
    }
  };

  // Remove item
  const handleRemoveFromCart = async (productId, size, color) => {
    await dispatch(
      removeFromCart({
        productId,
        guestId,
        userId,
        size,
        color,
      })
    );

    // 🔥 refresh cart after delete
    dispatch(fetchCart({ userId, guestId }));
  };

  return (
    <div>
      {cart?.products?.map((product, index) => (
        <div key={index} className="flex items-start justify-between py-4">
          {/* LEFT SIDE */}
          <div className="flex items-start">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 object-cover mr-4 rounded"
            />

            <div>
              <h3>{product.name}</h3>

              <p className="text-sm text-gray-500">
                Size: {product.size} | Color: {product.color}
              </p>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center mt-2">
                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      -1,
                      product.quantity,
                      product.size,
                      product.color
                    )
                  }
                  className="border rounded px-2 py-1 text-xl"
                >
                  -
                </button>

                <span className="mx-4">{product.quantity}</span>

                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      1,
                      product.quantity,
                      product.size,
                      product.color
                    )
                  }
                  className="border rounded px-2 py-1 text-xl"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="text-right">
            <p>${(product.price * product.quantity).toLocaleString()}</p>

            <button
              onClick={() =>
                handleRemoveFromCart(
                  product.productId,
                  product.size,
                  product.color
                )
              }
            >
              <RiDeleteBin3Line className="h-6 w-6 mt-2 text-red-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;
