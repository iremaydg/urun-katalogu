import React from 'react';
import { Card } from 'antd';
import './ProductCard.css';

interface ProductCardProps {
  image: string;
  title: string;
  price: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, title, price }) => {
  return (
    <Card className="custom-card">
      <div className="card-content">
        <img src={image} alt={title} className="product-image" />
        <div className="product-info">
          <h3>{title}</h3>
          <p>${price}</p>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
