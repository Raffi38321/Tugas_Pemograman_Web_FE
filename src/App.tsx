import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Kasir from "./pages/Kasir";
import DataProduk from "./pages/DataProduk";
import DataBahanBaku from "./pages/DataBahanBaku";
import DataPegawai from "./pages/DataPegawai";
import HakAkses from "./pages/HakAkses";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="kasir" element={<Kasir />} />
          <Route path="produk" element={<DataProduk />} />
          <Route path="bahan-baku" element={<DataBahanBaku />} />
          <Route path="pegawai" element={<DataPegawai />} />
          <Route path="hak-akses" element={<HakAkses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
