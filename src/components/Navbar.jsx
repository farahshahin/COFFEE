
import { useState, useEffect } from "react";
import { Navbar as BootstrapNavbar, Container } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import { useIsMobile } from "../hooks/useMobile";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [closing, setClosing] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [drawerView, setDrawerView] = useState("cart");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    notes: "",
  });

  const location = useLocation();
  const isMobile = useIsMobile();

  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const isHome = location.pathname === "/";
  const isSolid = !isHome || isScrolled || expanded || cartOpen;

  const closeMenu = () => {
    if (!expanded || closing) return;
    setClosing(true);
  };

  const closeCart = () => {
    setCartOpen(false);
    setDrawerView("cart");
    setOrderPlaced(false);
  };

  const handleNavigation = () => {
    setExpanded(false);
    setClosing(false);
    setCartOpen(false);
  };

  const openCart = () => {
    setExpanded(false);
    setClosing(false);
    setDrawerView("cart");
    setOrderPlaced(false);
    setCartOpen(true);
  };

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = expanded || cartOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [expanded, cartOpen]);

  const getPrice = (price) =>
      Number.parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

  const navItems = [
    { title: "Home", path: "/", end: true },
    { title: "Menu", path: "/menu" },
    { title: "About", path: "/about" },
    { title: "Contact", path: "/contact" },
  ];

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    if (!customer.name.trim() || !customer.phone.trim()) {
      return;
    }

    const order = {
      customer,
      items: cart,
      total: cartTotal,
      createdAt: new Date().toISOString(),
    };

    sessionStorage.setItem("coffeeLastOrder", JSON.stringify(order));

    clearCart();
    setOrderPlaced(true);
    setDrawerView("success");
  };

  return (
      <>
        <style>{`
        .site-navbar {
          z-index: 1030;
          transition: background-color 0.4s ease;
        }

        .coffee-logo {
          color: #F5EFE6 !important;
          text-decoration: none;
          font-family: var(--font-display);
        }

        .coffee-logo img {
          object-fit: contain;
        }

        .coffee-logo span {
          letter-spacing: 1px;
        }

        .desktop-links .nav-link {
          position: relative;
          color: #F5EFE6 !important;
          transition: color 0.3s ease;
        }

        .desktop-links .nav-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #B88955;
          transition: width 0.3s ease;
        }

        .desktop-links .nav-link:hover::after,
        .desktop-links .nav-link.active::after {
          width: 100%;
        }

        .desktop-links .nav-link:hover,
        .desktop-links .nav-link.active {
          color: #D8C0A5 !important;
        }

        .navbar-icon-button {
          width: 42px;
          height: 42px;
          border: 1px solid #F5EFE6 !important;
          color: #F5EFE6 !important;
          background: transparent !important;
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .navbar-icon-button:hover {
          background-color: #B88955 !important;
          color: #2B1E18 !important;
        }

        .cart-badge {
          min-width: 19px;
          height: 19px;
          padding: 0 4px;
          background-color: #B88955;
          color: #2B1E18;
          border: 2px solid #493326;
          font-size: 10px;
          font-weight: 700;
        }

        .fullscreen-menu {
          z-index: 1040;
          background-color: #493326;
          clip-path: circle(0% at calc(100% - 30px) 30px);
          animation: menuExpand 0.9s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        .fullscreen-menu.closing {
          pointer-events: none;
          animation: menuCollapse 0.9s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        @keyframes menuExpand {
          to {
            clip-path: circle(150% at calc(100% - 30px) 30px);
          }
        }

        @keyframes menuCollapse {
          from {
            clip-path: circle(150% at calc(100% - 30px) 30px);
          }
          to {
            clip-path: circle(0% at calc(100% - 30px) 30px);
          }
        }

        .close-menu {
          opacity: 0;
          animation: showContent 0.5s ease 0.55s forwards;
        }

        .menu-links .nav-link {
          color: #F5EFE6 !important;
          font-family: var(--font-display);
          opacity: 0;
          transform: translateY(20px);
          animation: showContent 0.65s ease forwards;
          transition: color 0.3s ease;
        }

        .menu-links .nav-link:nth-child(1) { animation-delay: 0.45s; }
        .menu-links .nav-link:nth-child(2) { animation-delay: 0.55s; }
        .menu-links .nav-link:nth-child(3) { animation-delay: 0.65s; }
        .menu-links .nav-link:nth-child(4) { animation-delay: 0.75s; }

        .menu-links .nav-link:hover,
        .menu-links .nav-link.active {
          color: #D8C0A5 !important;
        }

        @keyframes showContent {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fullscreen-menu.closing .menu-links .nav-link,
        .fullscreen-menu.closing .close-menu {
          animation: hideContent 0.2s ease forwards;
        }

        @keyframes hideContent {
          to {
            opacity: 0;
            transform: translateY(12px);
          }
        }

        .cart-overlay {
          z-index: 1050;
          background-color: rgba(43, 30, 24, 0.55);
          backdrop-filter: blur(7px);
          animation: fadeIn 0.3s ease forwards;
        }

        .cart-drawer {
          width: min(420px, 100%);
          background-color: #F5EFE6;
          color: #493326;
          animation: slideIn 0.35s ease forwards;
        }

        .cart-product {
          background-color: #F8F0E2;
          border: 1px solid rgba(216, 192, 165, 0.45);
        }

        .cart-product-image {
          width: 58px;
          height: 58px;
          object-fit: cover;
        }

        .quantity-button {
          width: 27px;
          height: 27px;
          border: 1px solid #D8C0A5;
          background-color: transparent;
          color: #493326;
        }

        .quantity-button:hover {
          background-color: #D8C0A5;
        }

        .checkout-button {
          background-color: #493326;
          color: #F5EFE6;
          border: 1px solid #493326;
          transition: background-color 0.3s ease;
        }

        .checkout-button:hover {
          background-color: #2B1E18;
          color: #F5EFE6;
        }

        .checkout-button:disabled {
          opacity: 0.5;
        }

        .checkout-input {
          background-color: #FFFDF9;
          border: 1px solid #D8C0A5;
          color: #493326;
        }

        .checkout-input:focus {
          border-color: #B88955;
          box-shadow: 0 0 0 0.2rem rgba(184, 137, 85, 0.15);
          outline: none;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 767px) {
          .coffee-logo img {
            width: 34px;
            height: 34px;
          }

          .coffee-logo span {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fullscreen-menu,
          .menu-links .nav-link,
          .close-menu,
          .cart-overlay,
          .cart-drawer {
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>

        <BootstrapNavbar
            fixed="top"
            className="site-navbar py-2"
            style={{
              backgroundColor: isSolid ? "#493326" : "transparent",
              transition: "background-color 0.4s ease",
            }}
        >
          <Container fluid className="position-relative px-4 px-lg-5 d-flex align-items-center">
            <NavLink
                to="/"
                onClick={handleNavigation}
                className="coffee-logo d-flex align-items-center gap-2 m-0"
            >
              <img
                  src="/logo.webp"
                  alt="COFFEE"
                  width="38"
                  height="38"
                  className="object-fit-contain"
                  loading="eager"
              />
              <span className="fs-4 fw-semibold">COFFEE</span>
            </NavLink>

            <nav className="desktop-links d-none d-md-flex position-absolute top-50 start-50 translate-middle align-items-center gap-3">
              {navItems.map((item) => (
                  <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={handleNavigation}
                      className="nav-link position-relative small"
                  >
                    {item.title}
                  </NavLink>
              ))}
            </nav>

            <div className="d-flex align-items-center gap-2 ms-auto">
              <button
                  type="button"
                  className="navbar-icon-button btn rounded-circle d-flex align-items-center justify-content-center p-0 position-relative"
                  onClick={openCart}
                  aria-label={`Shopping bag, ${cartCount} items`}
              >
                <i className="bi bi-bag fs-6"></i>

                {cartCount > 0 && (
                    <span className="cart-badge position-absolute top-0 start-100 translate-middle rounded-circle d-flex align-items-center justify-content-center">
                  {cartCount}
                </span>
                )}
              </button>

              {isMobile && (
                  <button
                      type="button"
                      className="navbar-icon-button btn rounded-circle d-flex align-items-center justify-content-center p-0"
                      onClick={() => {
                        setCartOpen(false);
                        setClosing(false);
                        setExpanded(true);
                      }}
                      aria-label="Open menu"
                  >
                    <i className="bi bi-list fs-4"></i>
                  </button>
              )}
            </div>
          </Container>
        </BootstrapNavbar>

        {isMobile && expanded && (
            <div
                className={`fullscreen-menu position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center ${
                    closing ? "closing" : ""
                }`}
                onAnimationEnd={(event) => {
                  if (event.animationName === "menuCollapse") {
                    setExpanded(false);
                    setClosing(false);
                  }
                }}
            >
              <button
                  type="button"
                  className="close-menu navbar-icon-button btn rounded-circle position-absolute top-0 end-0 mt-4 me-4 d-flex align-items-center justify-content-center p-0 fs-3"
                  onClick={closeMenu}
                  aria-label="Close menu"
              >
                <i className="bi bi-x"></i>
              </button>

              <nav className="menu-links d-flex flex-column align-items-center gap-3">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        onClick={closeMenu}
                        className="nav-link fs-2"
                    >
                      {item.title}
                    </NavLink>
                ))}
              </nav>
            </div>
        )}

        {cartOpen && (
            <div
                className="cart-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex justify-content-end"
                onClick={closeCart}
            >
              <aside
                  className="cart-drawer h-100 d-flex flex-column p-4"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Your order"
                  onClick={(event) => event.stopPropagation()}
              >
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center gap-3">
                    {drawerView === "checkout" && (
                        <button
                            type="button"
                            className="btn p-0 border-0"
                            style={{ color: "#493326" }}
                            onClick={() => setDrawerView("cart")}
                            aria-label="Back to cart"
                        >
                          <i className="bi bi-arrow-left fs-5"></i>
                        </button>
                    )}

                    <h4 className="mb-0" style={{ fontFamily: "var(--font-display)" }}>
                      {drawerView === "cart" && "Your order"}
                      {drawerView === "checkout" && "Checkout"}
                      {drawerView === "success" && "Order placed"}
                    </h4>
                  </div>

                  <button
                      type="button"
                      className="btn p-0 border-0"
                      style={{ color: "#493326" }}
                      onClick={closeCart}
                      aria-label="Close cart"
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>

                {drawerView === "cart" && (
                    <>
                      <div className="flex-grow-1 overflow-auto d-flex flex-column gap-3">
                        {cart.length === 0 ? (
                            <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center">
                              <i className="bi bi-bag fs-1 mb-3" style={{ color: "#B88955" }}></i>
                              <h5 style={{ fontFamily: "var(--font-display)" }}>
                                Your cart is empty
                              </h5>
                              <p className="small" style={{ color: "#8A7464" }}>
                                Add something delicious to get started.
                              </p>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="cart-product rounded-4 p-2 d-flex align-items-center gap-3"
                                >
                                  <img
                                      src={item.img}
                                      alt={item.name}
                                      className="cart-product-image rounded-3"
                                      loading="lazy"
                                  />

                                  <div className="flex-grow-1 overflow-hidden">
                                    <h6 className="small mb-1 text-truncate">{item.name}</h6>
                                    <small style={{ color: "#8A7464" }}>
                                      ${getPrice(item.price).toFixed(2)}
                                    </small>
                                  </div>

                                  <div className="d-flex align-items-center gap-2">
                                    <button
                                        type="button"
                                        className="quantity-button rounded-circle d-flex align-items-center justify-content-center p-0"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        aria-label={`Decrease ${item.name} quantity`}
                                    >
                                      <i className="bi bi-dash"></i>
                                    </button>

                                    <span className="small">{item.quantity}</span>

                                    <button
                                        type="button"
                                        className="quantity-button rounded-circle d-flex align-items-center justify-content-center p-0"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        aria-label={`Increase ${item.name} quantity`}
                                    >
                                      <i className="bi bi-plus"></i>
                                    </button>
                                  </div>

                                  <button
                                      type="button"
                                      className="btn p-0"
                                      style={{ color: "#9B7460" }}
                                      onClick={() => removeFromCart(item.id)}
                                      aria-label={`Remove ${item.name}`}
                                  >
                                    <i className="bi bi-trash3"></i>
                                  </button>
                                </div>
                            ))
                        )}
                      </div>

                      <div className="pt-3 mt-3 border-top" style={{ borderColor: "#D8C0A5" }}>
                        <div className="d-flex justify-content-between small mb-2">
                    <span style={{ color: "#8A7464" }}>
                      {cartCount} {cartCount === 1 ? "item" : "items"}
                    </span>
                          <span style={{ color: "#8A7464" }}>Pickup at the counter</span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="mb-0" style={{ fontFamily: "var(--font-display)" }}>
                            Total
                          </h5>
                          <h5 className="mb-0" style={{ fontFamily: "var(--font-display)" }}>
                            ${Number(cartTotal).toFixed(2)}
                          </h5>
                        </div>

                        <button
                            type="button"
                            className="checkout-button btn w-100 rounded-pill py-3"
                            disabled={cart.length === 0}
                            onClick={() => setDrawerView("checkout")}
                        >
                          Checkout <i className="bi bi-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </>
                )}

                {drawerView === "checkout" && (
                    <form
                        onSubmit={handlePlaceOrder}
                        className="flex-grow-1 d-flex flex-column"
                    >
                      <div className="flex-grow-1 overflow-auto">
                        <p className="small mb-4" style={{ color: "#8A7464" }}>
                          Enter your details to prepare your order for pickup.
                        </p>

                        <label htmlFor="customerName" className="form-label small">
                          Full name
                        </label>
                        <input
                            id="customerName"
                            name="name"
                            type="text"
                            className="form-control checkout-input rounded-3 mb-3"
                            placeholder="Your name"
                            value={customer.name}
                            onChange={handleCustomerChange}
                            required
                        />

                        <label htmlFor="customerPhone" className="form-label small">
                          Phone number
                        </label>
                        <input
                            id="customerPhone"
                            name="phone"
                            type="tel"
                            className="form-control checkout-input rounded-3 mb-3"
                            placeholder="Your phone number"
                            value={customer.phone}
                            onChange={handleCustomerChange}
                            required
                        />

                        <label htmlFor="customerNotes" className="form-label small">
                          Order notes (optional)
                        </label>
                        <textarea
                            id="customerNotes"
                            name="notes"
                            rows="3"
                            className="form-control checkout-input rounded-3 mb-4"
                            placeholder="Anything we should know?"
                            value={customer.notes}
                            onChange={handleCustomerChange}
                        />

                        <div className="rounded-4 p-3" style={{ backgroundColor: "#F8F0E2" }}>
                          <div className="d-flex justify-content-between small mb-2">
                            <span>Items</span>
                            <span>{cartCount}</span>
                          </div>
                          <div className="d-flex justify-content-between">
                            <span className="fw-semibold">Order total</span>
                            <span className="fw-semibold">
                        ${Number(cartTotal).toFixed(2)}
                      </span>
                          </div>
                          <p className="small mt-2 mb-0" style={{ color: "#8A7464" }}>
                            Pickup at the counter
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-top" style={{ borderColor: "#D8C0A5" }}>
                        <button
                            type="submit"
                            className="checkout-button btn w-100 rounded-pill py-3"
                        >
                          Place order <i className="bi bi-check2 ms-2"></i>
                        </button>
                      </div>
                    </form>
                )}

                {drawerView === "success" && (
                    <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center">
                      <div
                          className="rounded-circle d-flex align-items-center justify-content-center mb-4"
                          style={{
                            width: 80,
                            height: 80,
                            backgroundColor: "#D8C0A5",
                            color: "#493326",
                          }}
                      >
                        <i className="bi bi-check2 fs-1"></i>
                      </div>

                      <h4 style={{ fontFamily: "var(--font-display)" }}>
                        Thank you, {customer.name}!
                      </h4>

                      <p className="small mt-2" style={{ color: "#8A7464" }}>
                        Your order has been placed successfully.
                        <br />
                        We'll prepare it for pickup.
                      </p>

                      <button
                          type="button"
                          className="checkout-button btn rounded-pill px-5 py-3 mt-3"
                          onClick={closeCart}
                      >
                        Continue browsing
                      </button>
                    </div>
                )}
              </aside>
            </div>
        )}
      </>
  );
}
