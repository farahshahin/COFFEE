import { Container, Row, Col, Button } from "react-bootstrap";
import useProducts from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";

export default function BestSellers() {
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Failed to load products.</p>;
  }

  if (!products || products.length === 0) {return <p>No products found.</p>; }
  const spanishLatte = products.find((product) =>
    product.name.toLowerCase().includes("spanish")
  );

  const otherProducts = products
    .filter((product) => product.id !== spanishLatte?.id)
    .slice(0, 3);

  return (
    <>
      <style>{`
        .bestsellers-section {
          background-color: #F5EFE6;
          padding: 40px 0;
        }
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
        .bestsellers-button {
          background-color: transparent;
          border: none;
          color: #2B1E18;
          font-family: "Manrope", sans-serif;
          font-size: 11px;
          letter-spacing: 2px;
          padding: 10px 0;
        }
        .bestsellers-button:hover {
          background-color: transparent;
          color: #B88955;
        }
        .bestsellers-button span {
          background-color: #B88955;
          border-radius: 50%;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          margin-left: 10px;
        }
        .spanish-card {
          position: relative;
          height: 417px;
          border-radius: 22px;
          overflow: hidden;
          background-color: #493326;
        }
        .spanish-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .spanish-card:hover img {
          transform: scale(1.04);
        }
        .spanish-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(43, 30, 24, 0.9),
            rgba(43, 30, 24, 0.05) 75%
          );
        }
        .spanish-card-content {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 30px;
          z-index: 1;
          color: #FFFFFF;
        }
        .product-badge {
          display: inline-block;
          background-color: #B88955;
          color: #FFFFFF;
          border-radius: 20px;
          padding: 5px 12px;
          font-size: 9px;
          letter-spacing: 1px;
          margin-bottom: 18px;
        }
        .spanish-card-content h3 {
          color: #FFFFFF;
          font-family: "Fraunces", serif;
          font-size: 36px;
          margin-bottom: 8px;
        }
        .spanish-card-content p {
          color: #FFFFFF;
          font-family: "Manrope", sans-serif;
          font-size: 11px;
          margin-bottom: 18px;
        }
        .spanish-card-price {
          position: absolute;
          top: 25px;
          right: 25px;
          color: #FFFFFF;
          font-family: "Fraunces", serif;
          font-size: 24px;
          z-index: 2;
        }
        .spanish-add-button {
          background-color: #F5EFE6;
          border: none;
          border-radius: 30px;
          color: #2B1E18;
          padding: 10px 20px;
          font-size: 11px;
        }
        .spanish-add-button:hover {
          background-color: #B88955;
          color: #FFFFFF;
        }
        .best-product-card {
          position: relative;
          background-color: #F8F0E2;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          align-items: center;
          min-height: 129px;
          padding: 12px;
          height: 100%;
        }

        .best-product-card img {
          width: 96px;
          height: 96px;
          border-radius: 15px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .best-product-content {
          padding: 8px 18px;
          flex: 1;
          min-width: 0;
        }

        .best-product-content > p {
          color: #B88955;
          font-family: "Manrope", sans-serif;
          font-size: 9px;
          letter-spacing: 2px;
          margin-bottom: 5px;
        }

        .product-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 5px;
        }

        .product-heading h3 {
          color: #2B1E18;
          font-family: "Fraunces", serif;
          font-size: 19px;
          margin-bottom: 0;
        }

        .best-product-price {
          color: #2B1E18;
          font-family: "Fraunces", serif;
          font-size: 18px;
          flex-shrink: 0;
        }

        .best-product-content .product-note {
          color: #8B7565;
          font-family: "Manrope", sans-serif;
          font-size: 10px;
          letter-spacing: 0;
          margin-bottom: 8px;
        }

        .quick-add-button {
          background-color: transparent;
          border: 1px solid #D8C0A5;
          border-radius: 25px;
          color: #2B1E18;
          font-family: "Manrope", sans-serif;
          font-size: 9px;
          padding: 5px 12px;
        }
        .quick-add-button:hover {
          background-color: #D8C0A5;
          border-color: #D8C0A5;
          color: #FFFFFF;
        }
        @media (max-width: 991px) {
          .spanish-card {
            height: 420px;
          }
          .bestsellers-title {
            font-size: 40px;
          }
        }
        @media (max-width: 576px) {
          .bestsellers-title {
            font-size: 32px;
          }
          .spanish-card {
            height: 380px;
          }
          .spanish-card-content {
            padding: 22px;
          }

          .spanish-card-content h3 {
            font-size: 30px;
          }

          .best-product-card img {
            width: 85px;
            height: 85px;
          }

          .best-product-content {
            padding-left: 12px;
          }

          .product-heading h3 {
            font-size: 16px;
          }
            .spanish-add-button:hover,
.spanish-add-button:focus,
.spanish-add-button:active,
.spanish-add-button:focus-visible {
  background-color: #B88955 !important;
  border-color: #B88955 !important;
  color: #FFFFFF !important;
  box-shadow: none !important;
}

.quick-add-button:hover,
.quick-add-button:focus,
.quick-add-button:active,
.quick-add-button:focus-visible {
  background-color: #D8C0A5 !important;
  border-color: #D8C0A5 !important;
  color: #FFFFFF !important;
  box-shadow: none !important;
}
        }
      `}</style>

      <section className="bestsellers-section">
        <Container>

          <Row className="align-items-end justify-content-between">
            <Col>
              <p className="bestsellers-label">— BESTSELLERS</p>
              <h2 className="bestsellers-title">
                Most loved <em>at the bar.</em>
              </h2>
            </Col>

            
          </Row>

          <Row className="mt-2 g-4">

            <Col lg={6}>
              {spanishLatte && (
                <div className="spanish-card">
                  <img src={spanishLatte.img} alt={spanishLatte.name} />
                  <span className="spanish-card-price">${spanishLatte.price}</span>
                  <div className="spanish-card-content">
                    <span className="product-badge"> HOUSE FAVORITE</span>
                    <h3>{spanishLatte.name}</h3>
                    <p>{spanishLatte.note}</p>
                    <Button className="spanish-add-button">+ Add to cart</Button>
                  </div>
                </div>
              )}
            </Col>

            <Col lg={6}>
              <Row >
                {otherProducts.map((product) => (
                  <Col xs={12} key={product.id}>
                    <div className="best-product-card">
                      <img src={product.img} alt={product.name} />
                      <div className="best-product-content">
                        <p>{product.cat}</p>
                        <div className="product-heading">
                          <h3>{product.name}</h3>
                          <span className="best-product-price">
                            ${product.price}
                          </span>
                        </div>
                        <p className="product-note"> {product.note}</p>
                        <Button
                            className="quick-add-button"
                            onClick={() => addToCart(product)}
                        >
                          + Add to cart
                        </Button>
                      </div>

                    </div>
                  </Col>
                ))}
              </Row>
            </Col>

          </Row>
        </Container>
      </section>
    </>
  );
}
