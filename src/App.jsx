
import { Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Contact from "./pages/Contact.jsx";
import ProductDetails from "./pages/ProductDetails";

export default function App() {
    return (
        <CartProvider>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/about" element={<About />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/product/:id" element={<ProductDetails />} />


                <Route
                    path="*"
                    element={
                        <div className="container py-5 text-center">
                            <h1>404</h1>
                            <p>Page not found.</p>
                        </div>
                    }
                />
            </Routes>

            <Footer />
        </CartProvider>
    );
}
