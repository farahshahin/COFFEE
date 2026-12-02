import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function OurCoffeeExperience() {
  return (
    <section className="py-2" style={{ backgroundColor: "#F5EFE6" }}>
      <Container className="py-4">
        <Row className="align-items-center g-4">
          <Col lg={5}>
            <p className="text-uppercase mb-2" style={{ color: "#B88955", fontSize: "9px", letterSpacing: "3px" }}>
              — OUR COFFEE EXPERIENCE
            </p>

            <h2 className="mb-3" style={{ color: "#2B1E18", fontFamily: "Fraunces, serif", fontSize: "40px", lineHeight: 1.1 }}>
              Slow mornings,
              <br />
              <em style={{ color: "#B88955" }}>warm tables.</em>
            </h2>

            <p className="mb-2" style={{ color: "#8B7565", fontSize: "11px", lineHeight: 1.8 }}>
              Step inside to the scent of toasted hazelnut, warm butter, and freshly ground Ethiopian beans. Every cup is poured to order and meant to be enjoyed without a rush.
            </p>

            <p className="mb-4" style={{ color: "#8B7565", fontSize: "11px", lineHeight: 1.8 }}>
              Whether you stop by for a quiet morning flat white or linger over afternoon tiramisu with friends, our counter is your neighbourhood pause.
            </p>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <Button as={Link} to="/about" className="rounded-pill border-0 px-3 py-2" style={{ backgroundColor: "#493326", color: "#FFFFFF", fontSize: "10px", "--bs-btn-hover-bg": "#B88955", "--bs-btn-hover-color": "#FFFFFF", "--bs-btn-active-bg": "#B88955", "--bs-btn-active-color": "#FFFFFF" }}>
                About the café ↗
              </Button>

              <Button as={Link} to="/about" variant="outline-secondary" className="rounded-pill px-3 py-2" style={{ color: "#493326", borderColor: "#D8C0A5", fontSize: "10px", "--bs-btn-hover-bg": "#D8C0A5", "--bs-btn-hover-color": "#2B1E18", "--bs-btn-hover-border-color": "#D8C0A5" }}>
                Read our story
              </Button>
            </div>
          </Col>

          <Col lg={7}>
            <div className="rounded-4 p-3" style={{ height: "390px" }}>
              <Row className="g-2 align-items-center h-100">
                <Col xs={7}>
                  <img src="src/assets/interior.jpg" alt="Warm coffee shop interior" className="img-fluid w-100 rounded-4" style={{ height: "366px", objectFit: "cover" }} />
                </Col>

                <Col xs={5}>
                  <div className="d-flex flex-column gap-2">
                    <img src="/src/assets/iced.jpg" alt="Iced coffee" className="img-fluid w-100 rounded-4" style={{ height: "179px", objectFit: "cover" }} />
                    <img src="/src/assets/tiramisu.jpg" alt="Tiramisu dessert" className="img-fluid w-100 rounded-4" style={{ height: "179px", objectFit: "cover" }} />
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
