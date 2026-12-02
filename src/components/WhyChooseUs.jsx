
import { Container, Row, Col, Card } from "react-bootstrap";

const features = [
  {
    id: 1,
    icon: "◉",
    title: "Small-Batch Roasts",
    description: "Single-origin beans roasted in-house every Tuesday for bright, clean flavor."
  },
  {
    id: 2,
    icon: "◇",
    title: "Baked Before Sunrise",
    description: "72-hour laminated pastries, cheesecakes, and tarts finished fresh each morning."
  },
  {
    id: 3,
    icon: "▣",
    title: "Precision Craft",
    description: "Every espresso shot is dialed in by weight, and consistency is what we obsess over."
  },
  {
    id: 4,
    icon: "♡",
    title: "Warm Hospitality",
    description: "A calm, sunlit room built for unhurried mornings, good conversation, and small pauses."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-5 w-100" style={{ backgroundColor: "#F5EFE6" }}>
      <Container className="py-3">

        {/* Section Heading */}
        <Row className="align-items-end justify-content-between mb-4">
          <Col md={7}>
            <p className="text-uppercase mb-2" style={{ color: "#B88955", fontSize: "10px", letterSpacing: "4px" }}>
              — WHY CHOOSE US
            </p>

            <h2 className="mb-0" style={{ color: "#2B1E18", fontFamily: "Fraunces, serif", fontSize: "48px", lineHeight: 1.1 }}>
              Every detail <br />
              <em style={{ color: "#B88955" }}>poured with care.</em>
            </h2>
          </Col>

          <Col md={5} className="mt-3 mt-md-0 text-md-end">
            <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: "#F8F0E2", color: "#B88955", fontSize: "9px", letterSpacing: "1px" }}>
              ✧ 100% SPECIALTY COFFEE & PATISSERIE
            </span>
          </Col>
        </Row>

        {/* Feature Cards */}
        <Row className="g-3">
          {features.map((feature, index) => (
            <Col xs={6} lg={3} key={feature.id}>
              <Card className="h-100 rounded-4 p-3" style={{ backgroundColor: "#F8F0E2", border: "1px solid #D8C0A5" }}>

                <div className="d-flex align-items-center justify-content-center rounded-circle mb-3" style={{ width: "34px", height: "34px", backgroundColor: "#493326", color: "#D8C0A5", fontSize: "15px" }}>
                  {feature.icon}
                </div>

                <Card.Title className="mb-2" style={{ color: "#2B1E18", fontFamily: "Fraunces, serif", fontSize: "18px" }}>
                  {feature.title}
                </Card.Title>

                <Card.Text className="mb-3" style={{ color: "#8B7565", fontSize: "10px", lineHeight: 1.7 }}>
                  {feature.description}
                </Card.Text>

                <span className="mt-auto" style={{ color: "#B88955", fontSize: "10px" }}>
                  0{index + 1}
                </span>

              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
}
