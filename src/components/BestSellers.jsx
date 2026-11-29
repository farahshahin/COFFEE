import { Container, Row, Col, Button } from "react-bootstrap";
export default function BestSellers() {
    return (<>

<style>{`
  .bestsellers-label {
    color: #B88955;
    font-size: 10px;
    letter-spacing: 4px;
    margin-bottom: 12px;
    text-transform: uppercase;
  }

  .bestsellers-title {
    color: #2B1E18;
    font-family: "Fraunces", serif;
    font-size: 48px;
    font-weight: 400;
    line-height: 1.2;
    margin-bottom: 0;
  }

  .bestsellers-title em {
    color: #B88955;
    font-style: italic;
  }
`}</style>      <Container>
        <Row className="align-items-end justify-content-between">
            <col xs="auto">
               <p>— BESTSELLERS</p>
               <h2>Most loved <em>at the bar.</em></h2>
               <Button> Browse Full Menu</Button>
            
            </col>



        </Row>
      
      
      
      
      
      </Container>
      </>
);

}