import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Kasir from "./pages/Kasir";
import DataProduk from "./pages/DataProduk";
import DataBahanBaku from "./pages/DataBahanBaku";
import DataPegawai from "./pages/DataPegawai";
import HakAkses from "./pages/HakAkses";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="kasir" element={<Kasir />} />
            <Route path="produk" element={<DataProduk />} />
            <Route path="bahan-baku" element={<DataBahanBaku />} />
            <Route
              path="pegawai"
              element={
                <RoleRoute allowedRoles={["Admin", "Owner"]}>
                  <DataPegawai />
                </RoleRoute>
              }
            />
            <Route
              path="hak-akses"
              element={
                <RoleRoute allowedRoles={["Admin", "Owner"]}>
                  <HakAkses />
                </RoleRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
