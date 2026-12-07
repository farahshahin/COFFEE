
import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Checkout() {
    const navigate = useNavigate();
    const { cart, cartCount, cartTotal, clearCart } = useCart();

    const [customer, setCustomer] = useState({
        name: "",
        phone: "",
        email: "",
        notes: "",
    });

    const [error, setError] = useState("");

    const getPrice = (price) =>
        Number.parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setCustomer((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (cart.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        const order = {
            orderNumber: `CD-${Date.now()}`,
            customer,
            items: cart,
            total: cartTotal,
            itemCount: cartCount,
            orderDate: new Date().toISOString(),
            status: "Confirmed",
        };

        sessionStorage.setItem("coffeeLastOrder", JSON.stringify(order));

        clearCart();

        navigate("/order-success");
    };

    if (cart.length === 0) {
        return (
            <Container className="py-5 text-center" style={{ minHeight: "70vh" }}>
                <i className="bi bi-bag fs-1" style={{ color: "#B88955" }} />

                <h2 className="mt-3" style={{ color: "#493326" }}>
                    Your cart is empty
                </h2>

                <p style={{ color: "#8A7464" }}>
                    Add your favorite coffee before checking out.
                </p>

                <Link
                    to="/menu"
                    className="btn rounded-pill px-4 py-3 mt-3"
                    style={{
                        backgroundColor: "#493326",
                        color: "#F5EFE6",
                    }}
                >
                    Explore the menu
                </Link>
            </Container>
        );
    }

    return (
        <section
            className="py-5"
            style={{
                backgroundColor: "#F5EFE6",
                minHeight: "100vh",
                color: "#493326",
            }}
        >
            <Container className="py-4 py-lg-5">
                <div className="mb-5">
                    <p
                        className="text-uppercase small mb-2"
                        style={{ color: "#B88955", letterSpacing: "3px" }}
                    >
                        Almost yours
                    </p>

                    <h1 style={{ fontFamily: "var(--font-display)" }}>
                        Checkout
                    </h1>

                    <p style={{ color: "#8A7464" }}>
                        Complete your details and get your coffee ready.
                    </p>
                </div>

                <Row className="g-4 g-lg-5">
                    <Col lg={7}>
                        <div
                            className="rounded-4 p-4 p-lg-5"
                            style={{
                                backgroundColor: "#FFFDF9",
                                border: "1px solid #E6D6C3",
                            }}
                        >
                            <h4
                                className="mb-4"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                Pickup details
                            </h4>

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Full name</Form.Label>

                                    <Form.Control
                                        name="name"
                                        value={customer.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                        className="rounded-3 py-3"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Phone number</Form.Label>

                                    <Form.Control
                                        name="phone"
                                        type="tel"
                                        value={customer.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        required
                                        className="rounded-3 py-3"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email address (optional)</Form.Label>

                                    <Form.Control
                                        name="email"
                                        type="email"
                                        value={customer.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="rounded-3 py-3"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Order notes</Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        name="notes"
                                        value={customer.notes}
                                        onChange={handleChange}
                                        placeholder="Any special requests?"
                                        className="rounded-3"
                                    />
                                </Form.Group>

                                {error && (
                                    <p className="text-danger small">{error}</p>
                                )}

                                <Button
                                    type="submit"
                                    className="w-100 rounded-pill py-3 border-0"
                                    style={{
                                        backgroundColor: "#493326",
                                        color: "#F5EFE6",
                                    }}
                                >
                                    Place order
                                    <i className="bi bi-arrow-right ms-2" />
                                </Button>
                            </Form>
                        </div>
                    </Col>

                    <Col lg={5}>
                        <div
                            className="rounded-4 p-4 p-lg-5"
                            style={{
                                backgroundColor: "#EDE0CF",
                            }}
                        >
                            <h4
                                className="mb-4"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                Your order
                            </h4>

                            <div className="d-flex flex-column gap-3">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="d-flex align-items-center gap-3"
                                    >
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            width="65"
                                            height="65"
                                            className="rounded-3"
                                            style={{ objectFit: "cover" }}
                                        />

                                        <div className="flex-grow-1">
                                            <h6 className="mb-1">{item.name}</h6>

                                            <small style={{ color: "#8A7464" }}>
                                                Quantity: {item.quantity}
                                            </small>
                                        </div>

                                        <span className="small fw-semibold">
                      ${(getPrice(item.price) * item.quantity).toFixed(2)}
                    </span>
                                    </div>
                                ))}
                            </div>

                            <hr style={{ borderColor: "#C9AE91" }} />

                            <div className="d-flex justify-content-between mb-2">
                                <span>Items</span>
                                <span>{cartCount}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Pickup</span>
                                <span>Counter pickup</span>
                            </div>

                            <hr style={{ borderColor: "#C9AE91" }} />

                            <div className="d-flex justify-content-between">
                                <h5>Total</h5>

                                <h5>${Number(cartTotal).toFixed(2)}</h5>
                            </div>

                            <p className="small mt-3 mb-0" style={{ color: "#8A7464" }}>
                                Your order will be prepared for pickup at the counter.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
