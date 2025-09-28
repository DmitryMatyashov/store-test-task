import React, { memo } from "react";
import { Button, Typography, Card } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../../store/slices/cartSlice";
import type { CartItem as CartItemType } from "../../types";
import QuantityCounter from "../common/QuantityCounter";
import CategoryColor from "../common/CategoryColor";
import { formatPrice } from "../utils/formatPrice";

const { Text, Title } = Typography;

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = memo(
  ({ item }) => {
    const dispatch = useDispatch();

    console.log("Render - ", item.name);

    return (
      <Card size="small" className="cart-item">
        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "center",
          }}
        >
          <img
            src={item.image || "/placeholder-image.jpg"}
            alt={item.name}
            style={{
              width: 80,
              height: 80,
              objectFit: "cover",
              borderRadius: 8,
              flexShrink: 0,
            }}
          />

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}
            >
              <div>
                <CategoryColor category={item.category} />
                <Title
                  level={5}
                  style={{
                    margin: "6px 0 0",
                    lineHeight: 1.3,
                    fontSize: 14,
                  }}
                  ellipsis={{ rows: 2, tooltip: item.name }}
                >
                  {item.name}
                </Title>
              </div>
            </div>

            <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 8 }}>
              {formatPrice(item.price)} ₽ за шт.
            </Text>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Text strong style={{ color: "#1890ff", fontSize: 16, display: "block", marginBottom: 12 }}>
                {formatPrice(item.price * item.quantity)} ₽
              </Text>

              <QuantityCounter itemId={item.id} itemQuantity={item.quantity} />
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => dispatch(removeFromCart(item.id))}
                size="middle"
                className="cart-delete"
              />
            </div>
          </div>
        </div>
      </Card>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item.id === nextProps.item.id && prevProps.item.quantity === nextProps.item.quantity
);

export default CartItem;
