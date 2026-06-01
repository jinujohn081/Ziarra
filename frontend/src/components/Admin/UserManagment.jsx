import React from "react";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addUser,
  deleteUser,
  fetchUsers,
  updateUser,
} from "../../redux/slices/adminSlice";

const UserManagment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { users, loading, error } = useSelector((state) => state.admin);
  useEffect(() => {
    if (user && user.role != "admin") {
      navigate("/");
    }
  }, [user, navigate, dispatch]);

  useEffect(() => {
    if (user && user.role === "admin") {
      dispatch(fetchUsers());
    }
  }, [dispatch, user]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "", //Default role
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addUser({
        ...formData,
        role: formData.role.toLowerCase(), // 👈 HERE IS THE FIX
      })
    );

    setFormData({
      name: "",
      email: "",
      password: "",
      role: "customer",
    });
  };
  const handleRoleChange = (userId, newRole) => {
    dispatch(updateUser({ id: userId, role: newRole }));
  };
  const handleDeleteUser = (userId) => {
    if (window.confirm("Are you want to delete user?")) {
      dispatch(deleteUser(userId));
    }
  };
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h3 className="text-2xl font-bold mb-6">User Managment</h3>
      {/* Add New User form */}
      {loading && <p>Loading....</p>}
      {error && <p>Error:{error}....</p>}
      <div className="p-6 rounded-lg mb-6">
        <h3 className="text-lg font-bold mb-4">Add New User</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 rounded border required"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 rounded border required"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 rounded border required"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Role</label>
            <select
              name="role"
              value={formData.role}
              className="w-full p-2 rounded border required"
              onChange={handleChange}
            >
              <option>Customer</option>
              <option>Admin</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-green-500 text-white py-2 px-4 rounded g=hover:bg-green-600"
          >
            Add User
          </button>
        </form>
      </div>
      {/* user List management */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="min-w-full text-left text-gray-500">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
                  {user.name}
                </td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">
                  <select
                    value={user.role}
                    className="p-2 border rounded"
                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-4">
                  <button
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    onClick={() => handleDeleteUser(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagment;
//==================================

// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
//   addUser,
//   deleteUser,
//   updateUser,
//   fetchUsers,
// } from "../../redux/slices/adminSlice";

// const UserManagment = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { user } = useSelector((state) => state.auth);
//   const { users, loading, error } = useSelector((state) => state.admin);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "customer",
//   });

//   useEffect(() => {
//     if (user && user.role !== "admin") {
//       navigate("/");
//     } else {
//       dispatch(fetchUsers());
//     }
//   }, [user, navigate, dispatch]);

//   // Handle input change
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // Add user
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     dispatch(
//       addUser({
//         ...formData,
//         role: formData.role.toLowerCase(),
//       })
//     );

//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       role: "customer",
//     });
//   };

//   // Change role
//   const handleRoleChange = (userId, newRole) => {
//     dispatch(
//       updateUser({
//         id: userId,
//         role: newRole.toLowerCase(),
//       })
//     );
//   };

//   // Delete user
//   const handleDeleteUser = (userId) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       dispatch(deleteUser(userId));
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-6">
//       <h3 className="text-2xl font-bold mb-6">User Management</h3>

//       {loading && <p>Loading...</p>}
//       {error && <p className="text-red-500">Error: {error}</p>}

//       {/* ADD USER FORM */}
//       <div className="p-6 rounded-lg mb-6">
//         <h3 className="text-lg font-bold mb-4">Add New User</h3>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//             required
//           />

//           <select
//             name="role"
//             value={formData.role}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           >
//             <option value="customer">Customer</option>
//             <option value="admin">Admin</option>
//           </select>

//           <button
//             type="submit"
//             className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
//           >
//             Add User
//           </button>
//         </form>
//       </div>

//       {/* USER TABLE */}
//       <div className="overflow-x-auto shadow-md sm:rounded-lg">
//         <table className="min-w-full text-left text-gray-500">
//           <thead className="bg-gray-100 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="py-3 px-4">Name</th>
//               <th className="py-3 px-4">Email</th>
//               <th className="py-3 px-4">Role</th>
//               <th className="py-3 px-4">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((user) => (
//               <tr key={user._id} className="border-b hover:bg-gray-50">
//                 <td className="p-4 font-medium text-gray-900">
//                   {user.name}
//                 </td>

//                 <td className="p-4">{user.email}</td>

//                 <td className="p-4">
//                   <select
//                     value={user.role?.toLowerCase()}
//                     className="p-2 border rounded"
//                     onChange={(e) =>
//                       handleRoleChange(user._id, e.target.value)
//                     }
//                   >
//                     <option value="customer">Customer</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>

//                 <td className="p-4">
//                   <button
//                     className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//                     onClick={() => handleDeleteUser(user._id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default UserManagment;
