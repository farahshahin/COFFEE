
import { useEffect, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import interior from "../assets/interior.jpg";

const statistics = [
  { number: "12", label: "Origins Roasted" },
  { number: "72h", label: "Croissant Dough" },
  { number: "30+", label: "Cakes & Bakes" },
];

export default function AboutIntro() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current && sectionRef.current.getBoundingClientRect().top < window.innerHeight * 0.8) {
        setIsVisible(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className={`py-5 px-4 ${isVisible ? "intro-visible" : ""}`}>
      <style>{`
        .intro-image, .intro-content, .intro-stat {
          opacity: 0;
          transition: opacity 0.9s ease, transform 0.9s ease;
        }

        .intro-image { transform: translateX(-35px); }
        .intro-content { transform: translateX(35px); }
        .intro-stat { transform: translateY(18px); }

        .intro-visible .intro-image,
        .intro-visible .intro-content,
        .intro-visible .intro-stat {
          opacity: 1;
          transform: translate(0);
        }

        .intro-visible .intro-content { transition-delay: 0.2s; }
        .intro-visible .intro-stat:nth-child(2) { transition-delay: 0.2s; }
        .intro-visible .intro-stat:nth-child(3) { transition-delay: 0.4s; }

        @media (prefers-reduced-motion: reduce) {
          .intro-image, .intro-content, .intro-stat {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      <Container style={{ maxWidth: "1100px" }}>
        <div className="mt-5 mb-5">
          <small className="text-uppercase d-block mb-2" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "4px" }}>— About</small>
          <h1 className="mb-0" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, lineHeight: 1.2 }}>
            Warm rooms, <em style={{ color: "#B88955" }}>slow hands.</em>
          </h1>
        </div>

        <Row className="align-items-center justify-content-center g-5">
          <Col xs={12} md={5}>
            <img src={interior} alt="Coffee shop interior" className="intro-image img-fluid w-100 rounded-4" style={{ height: "440px", objectFit: "cover" }} />
          </Col>

          <Col xs={12} md={6} className="offset-md-1">
            <div className="intro-content">
              <small className="text-uppercase d-block mb-2" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "3px" }}>— About Us</small>
              <h2 className="mb-3" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(25px, 3vw, 36px)", fontWeight: 400, lineHeight: 1.2 }}>
                A room that smells of <em style={{ color: "#B88955" }}>toasted hazelnut</em> and warm vanilla.
              </h2>
              <p className="mb-4" style={{ color: "#806B5B", fontSize: "13px", lineHeight: 1.8 }}>
                We roast in small batches every Tuesday and bake before sunrise — croissants, cinnamon rolls, tarts and cheesecakes. Nothing is rushed, and nothing leaves the counter we wouldn't eat ourselves.
              </p>

              <hr style={{ borderColor: "#D8C0A5", opacity: 0.7 }} />

              <Row className="g-2 pt-2">
                {statistics.map((stat) => (
                  <Col xs={4} key={stat.label} className="intro-stat">
                    <h3 className="mb-1" style={{ fontFamily: "Georgia, serif", color: "#B88955", fontSize: "28px" }}>{stat.number}</h3>
                    <small className="text-uppercase" style={{ color: "#806B5B", fontSize: "8px", letterSpacing: "1px" }}>{stat.label}</small>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
