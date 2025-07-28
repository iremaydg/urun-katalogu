import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography, Spin, Tag, Rate } from "antd";
import "./ProductDetail.css";

const { Title, Paragraph, Text } = Typography;

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
};

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { //sayfa acilinca calisacak
    const fetchProduct = async () => {
      const cacheKey = `product_${id}`;
      const cached = localStorage.getItem(cacheKey);

      const startTime = Date.now(); // spinner süresini kontrol etmek icin

      if (cached) {
        setProduct(JSON.parse(cached));
      } else {
        try {
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          const data = await res.json();
          setProduct(data);
          localStorage.setItem(cacheKey, JSON.stringify(data));
        } catch (error) {
          console.error("Ürün getirilemedi:", error);
        }
      }

      //  gecikme, spinner göster
      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, 100 - elapsed);

      setTimeout(() => {
        setLoading(false);
      }, delay);
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Spin
        tip="Yükleniyor..."
        size="large"
        style={{ display: "block", margin: "40px auto" }}
      />
    );
  }

  if (!product) return <div>Ürün bulunamadı</div>;

  return (
    <div>
      <div
        className="product-detail-div"
        style={{ padding: 20, maxWidth: 800, margin: "auto" }}
      >
        <Title style={{ marginBottom: 40 }} level={2}>
          {product.title}
        </Title>

        <img
          src={product.image}
          alt={product.title}
          style={{ width: "100%", maxWidth: 400, marginBottom: 20 }}
        />

        <Paragraph style={{ marginBottom: 20 }}>
          <Text strong>Kategori: </Text>
          <Tag color="blue">{product.category}</Tag>
        </Paragraph>

        <Paragraph style={{ marginBottom: 30 }}>
          <Text strong>Açıklama: </Text>
          {product.description}
        </Paragraph>

        <Paragraph style={{ marginBottom: 10 }}>
          <Text strong>Değerlendirme: </Text>
          <Rate disabled defaultValue={product.rating.rate} />
          <Text style={{ marginLeft: 8 }}>({product.rating.count} oy)</Text>
        </Paragraph>

        <Paragraph style={{ marginBottom: 20 }}>
          <Text strong>Fiyat: </Text>${product.price}
        </Paragraph>

        <Button
          className="go-back-button"
          type="primary"
          onClick={() => navigate(-1)}
        >
          Geri Dön
        </Button>
      </div>
    </div>
  );
};

export default ProductDetail;
