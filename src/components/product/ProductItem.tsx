import React from "react";
import { Card, Button, Typography } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import type { Product } from "../../types";
import CategoryColor from "../common/CategoryColor";
import { formatPrice } from "../utils/formatPrice";
import type { RootState } from "../../store";
import QuantityCounter from "../common/QuantityCounter";

const { Title, Text, Paragraph } = Typography;

interface ProductCardProps {
  product: Product;
}

const ProductItem: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const cartItem = cartItems.find((item) => item.id === product.id);
  const isInCart = !!cartItem;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <Card
      key={product.id}
      hoverable
      cover={
        <img
          alt={product.name}
          src={product.image || "/placeholder-image.jpg"}
          style={{ height: 200, objectFit: "cover" }}
        />
      }
      actions={[
        isInCart ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <QuantityCounter itemId={product.id} itemQuantity={cartItem?.quantity || 1} />
          </div>
        ) : (
          <Button type="primary" icon={<ShoppingCartOutlined />} onClick={handleAddToCart}>
            В корзину
          </Button>
        ),
      ]}
    >
      <div className="card-wrapper">
        <CategoryColor category={product.category} />
        <Title level={4}>{product.name}</Title>
        <Paragraph ellipsis={{ rows: 2 }}>{product.description}</Paragraph>
        <Text strong style={{ fontSize: "18px", color: "#1890ff", marginTop: "auto" }}>
          {formatPrice(product.price)} ₽
        </Text>
      </div>
    </Card>
  );
};

export default ProductItem;
