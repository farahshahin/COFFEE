import { Container, Row, Col } from "react-bootstrap";
import ContactForm from "../components/ContactForm";

export default function Contact() {
    return (
        <section className="py-5" style={{backgroundColor: "#F5EFE6",marginTop: "45px", marginBottom: "20px",}}>
            <Container fluid className="px-3 px-md-5">
                <Row className="align-items-center justify-content-center g-4">
                    <Col lg={6}>
                        <img
                            src="/src/assets/interior.jpg"
                            alt="Coffee District cafe interior"
                            loading="lazy"
                            className="img-fluid w-100 rounded-4"
                            style={{height: "430px", objectFit: "cover",}}
                        />
                    </Col>

                    <Col lg={6}>
                        <div
                            className="mx-auto"
                            style={{maxWidth: "460px", transform: "translateY(18px)",}}
                        >
                            <ContactForm />
                            <p className="text-secondary mt-3 mb-0 small">
                                Nablus, Palestine
                                <span className="mx-2">·</span>
                                hello@coffeedistrict.com
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
