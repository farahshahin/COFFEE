
import { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import useProducts  from "../hooks/useProducts";

export default function ProductDetails() {
    const { id } = useParams();
    const { products, loading, error } = useProducts();

    const product = products.find(
        (item) => String(item.id) === String(id)
    );

    const [quantity, setQuantity] = useState(1);

    if (loading) {
        return <div className="text-center py-4">Loading product...</div>;
    }

    if (error || !product) {
        return (
            <Container className="text-center py-5">
                <h2>Product not found</h2>
            </Container>
        );
    }

    const subtotal = (Number(product.price) * quantity).toFixed(2);

    return (
        <section
            className="d-flex align-items-center"
            style={{
                backgroundColor: "#F5EFE6",
                minHeight: "calc(100vh - 160px)",
                marginTop: "80px",
                padding: "24px 0",
            }}
        >
            <Container className="px-3 px-md-4">
                <Row className="align-items-center justify-content-center g-3 g-lg-4">

                    <Col lg={6}>
                        <img
                            src={product.img}
                            alt={product.name}
                            className="img-fluid w-100 rounded-4"
                            style={{
                                height: "clamp(220px, 30vw, 360px)",
                                objectFit: "cover",
                            }}
                        />
                    </Col>

                    <Col lg={6}>
                        <div className="mx-auto" style={{ maxWidth: "430px" }}>
                            <p className="text-secondary small mb-2">
                                {product.cat}
                            </p>

                            <h1
                                className="mb-3"
                                style={{
                                    fontFamily: "Fraunces, serif",
                                    fontSize: "clamp(1.7rem, 2.7vw, 2.4rem)",
                                    fontWeight: 400,
                                    color: "#493326",
                                }}
                            >
                                {product.name}
                            </h1>

                            <h4 className="mb-3" style={{ fontFamily: "Fraunces, serif" }}>
                                ${Number(product.price).toFixed(2)}
                                <small className="text-secondary ms-2" style={{ fontSize: "0.8rem" }}>
                                    / each
                                </small>
                            </h4>

                            {product.note && (
                                <p className="text-secondary small mb-3">
                                    {product.note}
                                </p>
                            )}

                            <hr />

                            <div className="d-flex justify-content-between align-items-center py-2">
                                <span className="small">Quantity</span>

                                <div className="d-flex align-items-center gap-3 border rounded-4 px-3 py-2">
                                    <Button
                                        variant="link"
                                        className="text-dark text-decoration-none p-0"
                                        disabled={quantity <= 1}
                                        onClick={() => setQuantity((q) => q - 1)}
                                    >
                                        −
                                    </Button>

                                    <span className="small">{quantity}</span>

                                    <Button
                                        variant="link"
                                        className="text-dark text-decoration-none p-0"
                                        onClick={() => setQuantity((q) => q + 1)}
                                    >
                                        +
                                    </Button>
                                </div>
                            </div>

                            <div className="d-flex justify-content-between align-items-center my-3">
                                <span className="small text-secondary">Subtotal</span>
                                <h5 className="mb-0" style={{ fontFamily: "Fraunces, serif" }}>
                                    ${subtotal}
                                </h5>
                            </div>

                            <Button
                                className="w-100 rounded-3 py-2 border-0"
                                style={{ backgroundColor: "#634632" }}
                            >
                                Add to cart <span className="mx-2">·</span> ${subtotal}
                            </Button>

                            <hr className="my-3" />

                            <p className="small text-secondary mb-0">
                                Questions about ingredients or dietary needs?{" "}
                                <a href="/contact" style={{ color: "#493326" }}>
                                    Ask our café team
                                </a>
                            </p>
                        </div>
                    </Col>

                </Row>
            </Container>
        </section>
    );
}
