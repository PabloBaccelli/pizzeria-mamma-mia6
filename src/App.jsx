import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./js/components/Navbar";
import Footer from "./js/components/Footer";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Pizza from "./pages/Pizza";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />

          {/* Ruta dinámica */}
          <Route path="/pizza/:id" element={<Pizza />} />

          <Route path="/profile" element={<Profile />} />
          <Route path="/404" element={<NotFound />} />

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;