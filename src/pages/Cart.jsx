import { useContext } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import CartContext from "../context/cart-context";

export default function Cart() {
    const {
        cart,
        cartCount,
        cartTotal,
        updateQuantity,
        removeFromCart
    } = useContext(CartContext);

    const navigate = useNavigate();

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end"
            style={{
                zIndex: 2000,
                backgroundColor: "rgba(35, 25, 18, 0.45)",
                backdropFilter: "blur(6px)"
            }}
            onClick={() => navigate(-1)}
        >
            <aside
                className="h-100 d-flex flex-column"
                style={{
                    width: "min(100%, 380px)",
                    backgroundColor: "#FDF7EC",
                    color: "#493326",
                    boxShadow: "-10px 0 40px rgba(0,0,0,0.12)"
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="d-flex align-items-center justify-content-between px-4 py-4">
                    <button
                        className="btn p-0"
                        onClick={() => navigate(-1)}
                        aria-label="Back"
                    >
                        <span
                            className="rounded-circle border d-flex align-items-center justify-content-center"
                            style={{ width: 30, height: 30 }}
                        >
                            <i className="bi bi-arrow-left" />
                        </span>
                    </button>

                    <h4
                        className="mb-0"
                        style={{ fontFamily: "Fraunces, serif" }}
                    >
                        Your bag
                    </h4>

                    <button
                        className="btn p-0"
                        onClick={() => navigate(-1)}
                        aria-label="Close cart"
                    >
                        <i className="bi bi-x-lg" />
                    </button>
                </div>

                {/* Cart Products */}
                <div className="flex-grow-1 overflow-auto px-3">
                    {cart.length === 0 ? (
                        <div className="text-center py-5">
                            <i className="bi bi-bag fs-1" />
                            <p className="mt-3">Your bag is empty</p>

                            <Button
                                variant="link"
                                style={{ color: "#5A3D2B" }}
                                onClick={() => navigate("/Menu")}
                            >
                                Explore menu
                            </Button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div
                                key={item.id}
                                className="d-flex gap-3 py-3 border-bottom"
                                style={{ borderColor: "#E2D8C9" }}
                            >
                                <img
                                    src={item.img || item.image || item.thumbnail}
                                    alt={item.name || item.title}
                                    style={{
                                        width: 76,
                                        height: 88,
                                        objectFit: "cover",
                                        borderRadius: 10,
                                        backgroundColor: "#E9DDCC"
                                    }}
                                />

                                <div className="flex-grow-1">
                                    <div className="small fw-semibold">
                                        {item.name || item.title}
                                    </div>

                                    <div className="small mt-1">
                                        ${Number(item.price).toFixed(2)}
                                    </div>

                                    <div className="d-flex align-items-center gap-2 mt-2">
                                        <button
                                            className="btn btn-sm p-0"
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity - 1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span className="small">
                                            {item.quantity}
                                        </span>

                                        <button
                                            className="btn btn-sm p-0"
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity + 1)
                                            }
                                        >
                                            +
                                        </button>

                                        <button
                                            className="btn btn-sm text-muted p-0 ms-2"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>

                                <span className="small">
                                    ${(Number(item.price) * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))
                    )}
                </div>

                {/* Bottom Summary */}
                <div
                    className="px-3 pt-3 pb-4"
                    style={{ borderTop: "1px solid #E2D8C9" }}
                >
                    <div
                        className="d-flex justify-content-between align-items-center rounded-pill px-3 py-3 mb-3"
                        style={{ backgroundColor: "#F5EDDF" }}
                    >
                        <span className="small" style={{ color: "#8A7A68" }}>
                            {cartCount} {cartCount === 1 ? "item" : "items"} in bag
                        </span>

                        <span className="small fw-semibold">
                            ${Number(cartTotal).toFixed(2)}
                        </span>
                    </div>

                    <Button
                        disabled={cart.length === 0}
                        className="w-100 rounded-pill border-0 py-3"
                        style={{
                            backgroundColor: "#5A3D2B",
                            color: "#FDF7EC"
                        }}
                        onClick={() => navigate("/checkout")}
                    >
                        Checkout <i className="bi bi-arrow-right ms-2" />
                    </Button>
                </div>
            </aside>
        </div>
    );
}
