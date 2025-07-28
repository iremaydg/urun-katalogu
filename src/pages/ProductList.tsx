import React, { useEffect, useState } from "react";
import { Typography, Row, Col, Card, Spin } from "antd";
import "./ProductList.css";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

interface ProductListProps {
  selectedCategory: string;
}

const ProductList: React.FC<ProductListProps> = ({ selectedCategory }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true); // kategori degisince spinneri baslat

      const cacheKey = `products_${selectedCategory}`;
      const cached = localStorage.getItem(cacheKey);

      // spinner için başlangıç zamanı al
      const startTime = Date.now();

      if (cached !== null) {
        setProducts(JSON.parse(cached));
      } else {
        try {
          const response = await fetch(
            `https://fakestoreapi.com/products/category/${selectedCategory}`
          );
          const data = await response.json();
          setProducts(data);
          localStorage.setItem(cacheKey, JSON.stringify(data));
        } catch (error) {
          console.error("Ürünler alınamadı:", error);
        }
      }

      // saniye spinner göster
      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, 100 - elapsed);
      setTimeout(() => {
        setLoading(false);
      }, delay);
    };

    fetchProducts();
  }, [selectedCategory]);

  return (
    <div className="product-list">
      <Title level={3}>
        {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
      </Title>

      {loading ? (
        <Spin tip="Yükleniyor..." size="large" style={{ display: "block", margin: "40px auto" }} />
      ) : (
        <Row gutter={[24, 24]} justify="center">
          {products.map((product) => (
            <Col key={product.id} xs={24} sm={12} md={8}>
              <Card
                className="card-div"
                hoverable
                onClick={() => navigate(`/urunler/${product.id}`)}
                cover={
                  <img
                    alt={product.title}
                    src={product.image}
                    style={{ height: 150, objectFit: "contain", padding: 0 }}
                  />
                }
              >
                <Card.Meta
                  style={{ padding: 10 }}
                  title={product.title}
                  description={`$${product.price}`}
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default ProductList;
