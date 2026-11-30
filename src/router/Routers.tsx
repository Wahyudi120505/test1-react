import { createBrowserRouter, Link, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import ListProduct from "../pages/ListProduct";
import ProtectedRouter from "./ProtectedRouter";
import MainLayout from "../layout/MainLayout";

const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  {
    path: "/unauthorized",
    element: (
      <div className="p-8 text-center">
        <h1 className="text-xl font-semibold mb-2">Akses ditolak</h1>
        <Link to="/" className="text-blue-600 underline">Kembali ke login</Link>
      </div>
    ),
  },
  {
    path: "/admin",
    element: <ProtectedRouter allowedRoles={["ADMIN"]} />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="list-products" replace /> },
          { path: "list-products", element: <ListProduct /> },
        ],
      },
    ],
  },
  {
    path: "/kasir",
    element: <ProtectedRouter allowedRoles={["KASIR"]} />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="list-products" replace /> },
          { path: "list-products", element: <ListProduct /> },
        ],
      },
    ],
  },
]);

export default router;
