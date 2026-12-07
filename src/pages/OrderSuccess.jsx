
import { useEffect, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

function OrderSuccess() {
    const navigate = useNavigate();
    const [order] = useState(() => {
        const savedOrder = sessionStorage.getItem("coffeeLastOrder");

        if (!savedOrder) {
            return null;
        }

        try {
            return JSON.parse(savedOrder);
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (!order) {
            navigate("/menu", {replace: true});
        }
    }, [navigate, order]);

    if (!order) {
        return null;
    }

    return (
        <section
            className="d-flex align-items-center py-5"
            style={{
                backgroundColor: "#F5EFE6",
                minHeight: "100vh",
                color: "#493326",
            }}
        >
            <Container className="text-center py-5">
                <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#D8C0A5",
                        color: "#493326",
                    }}
                >
                    <i className="bi bi-check2 fs-1"/>
                </div>

                <p
                    className="text-uppercase small"
                    style={{color: "#B88955", letterSpacing: "3px"}}
                >
                    Thank you
                </p>

                <h1
                    className="mb-3"
                    style={{fontFamily: "var(--font-display)"}}
                >
                    Your order is confirmed!
                </h1>

                <p style={{color: "#8A7464"}}>
                    Thank you, {order.customer.name}.
                    <br/>
                    We're getting your coffee ready.
                </p>

                <div
                    className="rounded-4 p-4 mx-auto my-4 text-start"
                    style={{
                        backgroundColor: "#FFFDF9",
                        maxWidth: 480,
                        border: "1px solid #E6D6C3",
                    }}
                >
                    <div className="d-flex justify-content-between mb-3">
                        <span>Order number</span>
                        <span className="fw-semibold">{order.orderNumber}</span>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                        <span>Items</span>
                        <span>{order.itemCount}</span>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                        <span>Pickup</span>
                        <span>Counter pickup</span>
                    </div>

                    <hr/>

                    <div className="d-flex justify-content-between">
                        <span className="fw-semibold">Total paid</span>
                        <span className="fw-semibold">
              ${Number(order.total).toFixed(2)}
            </span>
                    </div>
                </div>

                <Link to="/menu">
                    <Button
                        className="rounded-pill px-5 py-3 border-0"
                        style={{
                            backgroundColor: "#493326",
                            color: "#F5EFE6",
                        }}
                    >
                        Continue browsing
                        <i className="bi bi-arrow-right ms-2"/>
                    </Button>
                </Link>
            </Container>
        </section>
    );
}

export default OrderSuccess
