import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="position-relative overflow-hidden" style={{ backgroundColor: "#493326", color: "#F5EFE6" }}>
      <Container className="position-relative py-5" style={{ zIndex: 1 }}>
        <Row className="gy-4">
          {/* Logo and Social Media */}
          <Col xs={12} md={5} lg={4}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-cup-hot fs-3" style={{ color: "#B88955" }}></i>
              <span className="fs-4 fw-semibold" style={{ letterSpacing: "1px" }}>
                COFFEE
              </span>
            </div>

            <p className="small mb-4" style={{ color: "#D8C0A5", lineHeight: "1.8" }}>
              Single-origin coffee, iced pours, and warm
              pastries crafted fresh every morning.
            </p>

            <div className="d-flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="d-flex align-items-center justify-content-center rounded-circle text-decoration-none"
                style={{
                  width: "42px",
                  height: "42px",
                  border: "1px solid #F5EFE6",
                  color: "#F5EFE6",
                  backgroundColor: "transparent"
                }}
              >
                <i className="bi bi-instagram"></i>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="d-flex align-items-center justify-content-center rounded-circle text-decoration-none"
                style={{
                  width: "42px",
                  height: "42px",
                  border: "1px solid #F5EFE6",
                  color: "#F5EFE6",
                  backgroundColor: "transparent"
                }}
              >
                <i className="bi bi-facebook"></i>
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="d-flex align-items-center justify-content-center rounded-circle text-decoration-none"
                style={{
                  width: "42px",
                  height: "42px",
                  border: "1px solid #F5EFE6",
                  color: "#F5EFE6",
                  backgroundColor: "transparent"
                }}
              >
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </Col>

          {/* Explore */}
          <Col xs={6} md={3} lg={2}>
            <h6 className="small text-uppercase mb-3" style={{ color: "#B88955" }}>
              Explore
            </h6>

            <div className="d-flex flex-column gap-2">
              <a href="/" className="text-decoration-none small" style={{ color: "#F5EFE6" }}>Home</a>
              <a href="/menu" className="text-decoration-none small" style={{ color: "#F5EFE6" }}>Menu</a>
              <a href="/about" className="text-decoration-none small" style={{ color: "#F5EFE6" }}>About</a>
              <a href="/about" className="text-decoration-none small" style={{ color: "#F5EFE6" }}>Our Story</a>
              <a href="/contact" className="text-decoration-none small" style={{ color: "#F5EFE6" }}>Contact</a>
            </div>
          </Col>

          {/* Visit */}
          {/* Visit */}
          <Col xs={6} md={4} lg={3}>
            <h6 className="small text-uppercase mb-3" style={{ color: "#B88955" }}>
              Visit
            </h6>

            <div className="small" style={{ color: "#D8C0A5", lineHeight: "1.9" }}>
              <p className="mb-1">Rafidia Street</p>
              <p className="mb-1">Nablus, Palestine</p>
              <p className="mb-1">+970 599 000 000</p>
              <p className="mb-0">hello@coffee.com</p>
            </div>
          </Col>
          <Col xs={12} lg={3}>
            <h6 className="small text-uppercase mb-3" style={{ color: "#B88955" }}>
              Hours
            </h6>

            <div
              className="d-flex justify-content-between border-bottom pb-2 mb-2 small"
              style={{ borderColor: "#D8C0A5" }}
            >
              <span style={{ color: "#D8C0A5" }}>Mon – Fri</span>
              <span>7:00 — 22:00</span>
            </div>

            <div
              className="d-flex justify-content-between border-bottom pb-2 mb-2 small"
              style={{ borderColor: "#D8C0A5" }}
            >
              <span style={{ color: "#D8C0A5" }}>Saturday</span>
              <span>8:00 — 23:00</span>
            </div>

            <div className="d-flex justify-content-between small">
              <span style={{ color: "#D8C0A5" }}>Sunday</span>
              <span>8:00 — 20:00</span>
            </div>
          </Col>

        </Row>

        <hr className="my-4" style={{ borderColor: "#D8C0A5", opacity: 0.3 }} />

        <div className="text-center small" style={{ color: "#D8C0A5" }}>
          © {new Date().getFullYear()} Coffee District. All rights reserved.
        </div>
      </Container>

      {/* Background Word */}
      <div
        className="position-absolute bottom-0 start-50 translate-middle-x pe-none text-nowrap fw-bold"
        style={{
          fontSize: "clamp(4rem, 14vw, 12rem)",
          lineHeight: "0.8",
          color: "#F5EFE6",
          opacity: 0.04,
          zIndex: 0
        }}
      >
        COFFEE
      </div>
    </footer>
  );
}

