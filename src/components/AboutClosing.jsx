
import { Container, Row, Col } from "react-bootstrap";

export default function AboutClosing() {
  return (
    <section className="py-5 px-4">
      <Container className="py-lg-5" style={{ maxWidth: "1000px" }}>
        <Row className="align-items-center justify-content-center g-4">
          <Col xs={12} md={5}>
            <Row className="align-items-center g-3">
              <Col xs={6}>
                <img
                  src="/src/assets/iced.jpg"
                  alt="Espresso coffee"
                  className="img-fluid w-100 rounded-3"
                  style={{ height: "210px", objectFit: "cover" }}
                />

                <small className="d-block mt-2" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "1px" }}>
                  YOUR FAVOURITE CUP
                </small>
              </Col>

              <Col xs={6} className="pt-md-5">
                <img
                  src="/src/assets/croissant.jpg"
                  alt="Freshly baked croissant"
                  className="img-fluid w-100 rounded-3"
                  style={{ height: "210px", objectFit: "cover" }}
                />

                <small className="d-block mt-2" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "1px" }}>
                  A LITTLE SOMETHING SWEET
                </small>
              </Col>
            </Row>
          </Col>

          <Col xs={12} md={6} className="offset-md-1">
            <small className="text-uppercase d-block mb-3" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "3px" }}>
              THE COFFEE FEELING
            </small>

            <h2 className="mb-3" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(27px, 3.5vw, 38px)", fontWeight: 400, lineHeight: 1.2 }}>
              Stay a little. <em style={{ color: "#B88955" }}>Make it your moment.</em>
            </h2>

            <p className="mb-2" style={{ color: "#806B5B", fontSize: "12px", lineHeight: 1.8 }}>
              We believe a café is as much about how you feel as what you taste. A warm welcome, a lovely cup and time to enjoy it — that's the heart of COFFEE.
            </p>

            <p className="mb-4" style={{ color: "#806B5B", fontSize: "12px", lineHeight: 1.8 }}>
              Come for your usual. Stay for the conversation. We'd love to hear what makes a café feel like yours.
            </p>

            <a href="/contact" className="btn rounded-2 px-4 py-2 text-decoration-none" style={{ color: "#806B5B", border: "1px solid #D8C0A5", fontSize: "10px" }}>
              Say hello <span className="ms-2">→</span>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
