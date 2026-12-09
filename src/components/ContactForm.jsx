
import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!submitted) return;

        const timer = setTimeout(() => {
            setSubmitted(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, [submitted]);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    }

    return (
        <div className="w-100">
            <h1
                className="mb-3"
                style={{
                    fontFamily: "Fraunces",
                    fontSize: "2.5rem",
                    color: "#493326",
                }}
            >
                Say hello
            </h1>

            {submitted ? (
                <div
                    className="rounded-4 p-4 mb-4"
                    style={{ backgroundColor: "#F3E8D7", color: "#493326" }}
                >
                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                        style={{
                            width: 44,
                            height: 44,
                            backgroundColor: "#8B6B50",
                            color: "white",
                            fontSize: "1.3rem",
                        }}
                    >
                        ✓
                    </div>

                    <h3 style={{ fontFamily: "Fraunces", fontSize: "1.5rem" }}>
                        Message received!
                    </h3>

                    <p className="text-secondary small mb-0">
                        Thank you for reaching out. We appreciate your message and will get back to you soon.
                    </p>
                </div>
            ) : (
                <Form onSubmit={handleSubmit}>
                    <Form.Control
                        type="text"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border-0 border-bottom rounded-0 bg-transparent shadow-none px-0 py-2 mb-3"
                        style={{ fontSize: "0.9rem" }}
                    />

                    <Form.Control
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border-0 border-bottom rounded-0 bg-transparent shadow-none px-0 py-2 mb-3"
                        style={{ fontSize: "0.9rem" }}
                    />

                    <Form.Control
                        as="textarea"
                        rows={3}
                        name="message"
                        placeholder="What can we brew or bake for you?"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="border-0 border-bottom rounded-0 bg-transparent shadow-none px-0 py-2 mb-3"
                        style={{ fontSize: "0.9rem", resize: "none" }}
                    />

                    <Button
                        type="submit"
                        className="rounded-pill px-4 py-2 border-0"
                        style={{
                            backgroundColor: "#634632",
                            fontSize: "0.85rem",
                        }}
                    >
                        Send message <span className="ms-2">→</span>
                    </Button>
                </Form>
            )}
        </div>
    );
}
