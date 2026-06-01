import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { useDispatch, useSelector, Provider } from "react-redux";

import store from "./redux/store";
import { fetchCart } from "./redux/slices/cartSlice";

import UserLayout from "./components/Layout/UserLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProfilePage from "./pages/ProfilePage";
import CollectionPage from "./pages/CollectionPage";
import ProductsDetails from "./components/Products/ProductsDetails";
import CheckOut from "./components/Cart/CheckOut";
import OrderConformationPage from "./pages/OrderConformationPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import MyOrders from "./pages/MyOrders";

import AdminLayout from "./components/Admin/AdminLayout";
import AdminHomePage from "./pages/AdminHomePage";
import UserManagment from "./components/Admin/UserManagment";
import ProductManagemet from "./components/Admin/ProductManagemet";
import EditProductPage from "./components/Admin/EditProductPage";
import OrderManagment from "./components/Admin/OrderManagment";
import ProtectedRoutes from "./components/Common/ProtectedRoutes";

/* =========================
   APP LOGIC (INSIDE PROVIDER)
========================= */
function AppContent() {
  const dispatch = useDispatch();
  const { user, guestId } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchCart({ userId: user._id, guestId }));
    }
  }, [user?._id, guestId, dispatch]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="collections/:collection" element={<CollectionPage />} />
          <Route path="product/:id" element={<ProductsDetails />} />
          <Route path="checkout" element={<CheckOut />} />
          <Route
            path="order-conformation"
            element={<OrderConformationPage />}
          />
          <Route path="order/:id" element={<OrderDetailsPage />} />
          <Route path="my-orders" element={<MyOrders />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoutes role="admin">
              <AdminLayout />
            </ProtectedRoutes>
          }
        >
          <Route index element={<AdminHomePage />} />
          <Route path="users" element={<UserManagment />} />
          <Route path="products" element={<ProductManagemet />} />
          <Route path="products/:id/edit" element={<EditProductPage />} />
          <Route path="orders" element={<OrderManagment />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

/* =========================
   WRAPPER (PROVIDER OUTSIDE)
========================= */
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
