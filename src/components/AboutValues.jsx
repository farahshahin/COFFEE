
import { Container, Row, Col } from "react-bootstrap";

const values = [
  {
    number: "01",
    title: "Coffee, with character.",
    description: "From a comforting latte to a refreshing iced pour, we love the little details that make each cup your own.",
  },
  {
    number: "02",
    title: "A sweeter kind of pause.",
    description: "Flaky pastries, delicate cakes and creamy desserts. Something familiar to return to, or something new to fall in love with.",
  },
  {
    number: "03",
    title: "Room for your everyday.",
    description: "A quiet coffee alone, a catch-up with a friend, a moment between plans. There's a place for all of them here.",
  },
];

export default function AboutValues() {
  return (
    <section className="py-5 px-4" style={{ backgroundColor: "#F5EBDD" }}>
      <Container className="py-3" style={{ maxWidth: "1100px" }}>
        <small className="text-uppercase d-block mb-2" style={{ color: "#B88955", fontSize: "8px", letterSpacing: "3px" }}>
          — The Things That Matter
        </small>

        <h2 className="mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(27px, 4vw, 38px)", fontWeight: 400, lineHeight: 1.2, maxWidth: "500px" }}>
          More than a cup. <em style={{ color: "#B88955" }}>A little connection.</em>
        </h2>

        <Row className="g-4">
          {values.map((value) => (
            <Col xs={12} md={4} key={value.number}>
              <small className="d-block mb-3" style={{ color: "#B88955", fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                {value.number}
              </small>

              <h5 className="mb-2" style={{ fontFamily: "Georgia, serif", fontWeight: 400 }}>
                {value.title}
              </h5>

              <p className="mb-0" style={{ color: "#806B5B", fontSize: "12px", lineHeight: 1.8 }}>
                {value.description}
              </p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
