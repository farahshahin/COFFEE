import { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import {useNavigate} from "react-router-dom"

import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const [isAdded, setIsAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { addToCart } = useCart();
  const navigate = useNavigate();
  // Reset added state automatically
  useEffect(() => {
    if (!isAdded) return;

    const timer = setTimeout(() => {
      setIsAdded(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isAdded]);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
  };

  return (
      <>
        <style>{`
        .product-card {
          background-color: #f8efe1;
          border: none;
          border-radius: 28px;
          padding: 10px;
          height: 100%;
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-5px);
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 260px;
          overflow: hidden;
          border-radius: 22px;
          background-color: #e9dcc9;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: opacity 0.3s ease;
        }

        .product-image.loading {
          opacity: 0;
        }

        .product-image.loaded {
          opacity: 1;
        }

        .image-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #98785b;
          font-size: 13px;
          background: linear-gradient(
            110deg,
            #e9dcc9 30%,
            #f5eadb 50%,
            #e9dcc9 70%
          );
          background-size: 200% 100%;
          animation: imageShimmer 1.5s infinite;
        }

        @keyframes imageShimmer {
          from {
            background-position: 200% 0;
          }
          to {
            background-position: -200% 0;
          }
        }

        .product-category {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: #eee4d5;
          color: #765b45;
          padding: 6px 12px;
          border-radius: 30px;
          font-size: 11px;
          z-index: 2;
        }

        .product-price {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background-color: #70452c;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Georgia, serif;
          z-index: 2;
        }

        .product-name {
          color: #70452c;
          font-family: Georgia, serif;
          font-size: 20px;
          margin-bottom: 18px;
        }

        .add-to-cart-btn {
          width: 100%;
          min-height: 52px;
          background: transparent;
          border: 1px solid #dfd1bd;
          border-radius: 30px;
          color: #70452c;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 8px 6px 18px;
          transition: all 0.3s ease;
        }

        .add-to-cart-btn:hover {
          background-color: #70452c;
          color: white;
          border-color: #70452c;
        }

        .add-cart-icon {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          border-radius: 50%;
          background-color: #c69a6d;
          color: #70452c;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          transition: all 0.3s ease;
        }

        .add-cart-icon.added {
          background-color: #ffffff;
          color: #70452c;
          animation: addedPop 0.3s ease;
        }

        .add-to-cart-btn.added-btn,
        .add-to-cart-btn.added-btn:hover {
          border-color: #ffffff;
          color: #70452c;
          background-color: #ffffff;
        }

        @keyframes addedPop {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          70% {
            transform: scale(1.2);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

        <Card className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
          <div className="product-image-wrapper">
            {!imageLoaded && !imageError && (
                <div className="image-placeholder">
                  Loading image...
                </div>
            )}

            {imageError ? (
                <div className="image-placeholder">
                  Image unavailable
                </div>
            ) : (
                <Card.Img
                    src={product.img}
                    alt={product.name}
                    className={`product-image ${
                        imageLoaded ? "loaded" : "loading"
                    }`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                />
            )}

            <span className="product-category">
            {product.cat}
          </span>

            <span className="product-price">
            ${product.price}
          </span>
          </div>

          <Card.Body className="p-2 pt-3">
            <Card.Title className="product-name">
              {product.name}
            </Card.Title>

            <Button
                className={`add-to-cart-btn ${
                    isAdded ? "added-btn" : ""
                }`}
                onClick={handleAddToCart}
            >
            <span>
              {isAdded ? "Added to cart" : "Add to cart"}
            </span>

              <span
                  className={`add-cart-icon ${
                      isAdded ? "added" : ""
                  }`}
              >
              {isAdded ? "✓" : "+"}
            </span>
            </Button>
          </Card.Body>
        </Card>
      </>
  );
}
