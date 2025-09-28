// components/cart/Cart.tsx
import React, { useMemo } from "react";
import { Drawer, List, Button, Typography, Space, Empty } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";
import { closeCart, clearCart } from "../../store/slices/cartSlice";
import CartItem from "./CartItem";
import { formatPrice } from "../utils/formatPrice";

const { Title, Text } = Typography;

const Cart: React.FC = React.memo(() => {
  const dispatch = useDispatch();
  const { items, isOpen } = useSelector((state: RootState) => state.cart);

  const { total, totalItems } = useMemo(() => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    return { total, totalItems };
  }, [items]);

  const cartItems = useMemo(() => {
    return items.map((item) => ({
      ...item,
      key: item.id,
    }));
  }, [items]);

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <Drawer
      title="Корзина покупок"
      placement="right"
      onClose={handleClose}
      open={isOpen}
      width={450}
      styles={{
        body: {
          padding: 0,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        },
      }}
    >
      {items.length === 0 ? (
        <Empty
          image={<ShoppingCartOutlined style={{ fontSize: 48, color: "#ccc" }} />}
          imageStyle={{ height: 60 }}
          description="Корзина пуста"
          className="cart-empty"
        />
      ) : (
        <div className="cart-wrapper">
          <div
            style={{
              flex: 1,
              overflow: "auto",
              padding: "0 16px",
            }}
          >
            <List
              dataSource={cartItems}
              renderItem={(item) => <CartItem item={item} />}
              style={{ padding: "16px 0" }}
            />
          </div>

          <div className="cart-footer">
            <Space direction="vertical" style={{ width: "100%" }}>
              <Space style={{ width: "100%", justifyContent: "space-between" }}>
                <Text strong style={{ fontSize: 16 }}>
                  Итого:
                </Text>
                <Title level={3} style={{ margin: 0, color: "#1890ff" }}>
                  {formatPrice(total)} ₽
                </Title>
              </Space>

              <Text type="secondary" style={{ fontSize: 12 }}>
                {totalItems} товар(ов) на сумму
              </Text>

              <Button type="primary" block size="large" style={{ marginTop: 8 }}>
                Оформить заказ
              </Button>

              <Button danger block onClick={handleClearCart} style={{ marginTop: 8 }}>
                Очистить корзину
              </Button>
            </Space>
          </div>
        </div>
      )}
    </Drawer>
  );
});

Cart.displayName = "Cart";

export default Cart;
