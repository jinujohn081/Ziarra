import React, { useState, useEffect } from "react";

import { Link, useNavigate, useLocation } from "react-router-dom";
import login from "../assets/login.webp";

import { loginUser } from "../redux/slices/authSlice";
import { mergeCart, fetchCart } from "../redux/slices/cartSlice";

import { useDispatch, useSelector } from "react-redux";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, guestId, error, loading } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const redirect = new URLSearchParams(location.search).get("redirect") || "/";

  // =========================
  // AFTER LOGIN SUCCESS
  // =========================
  useEffect(() => {
    if (!user) return;

    const handleAfterAuth = async () => {
      try {
        if (guestId && cart?.products?.length > 0) {
          await dispatch(mergeCart({ guestId, user }));
        }

        await dispatch(fetchCart({ userId: user._id }));

        navigate(redirect);
      } catch (err) {
        console.error(err);
      }
    };

    handleAfterAuth();
  }, [user, guestId, cart, dispatch, navigate, redirect]);

  // =========================
  // LOGIN SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    await dispatch(
      loginUser({
        email,
        password,
      })
    );
  };

  return (
    <div className="flex">
      {/* LEFT SECTION */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <div className="flex justify-center mb-6">
            <h3 className="text-xl font-medium">Ziarra</h3>
          </div>

          <p className="text-center mb-6">
            Enter username and password to Login
          </p>

          {/* ERROR MESSAGE 🔥 */}
          {error && (
            <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
          )}

          {/* EMAIL */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-2 rounded-lg font-semibold"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* REGISTER */}
          <p className="mt-6 text-center text-sm">
            Don't have an account?
            <Link
              to={`/register?redirect=${encodeURIComponent(redirect)}`}
              className="text-blue-500"
            >
              Register
            </Link>
          </p>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="hidden md:block w-1/2 bg-gray-800">
        <img src={login} alt="login" className="h-full w-full object-cover" />
      </div>
    </div>
  );
};

export default Login;
