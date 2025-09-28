import { CaretDownOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { Badge, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store/slices/cartSlice";
import type { RootState } from "../../store";

const CartButton: React.FC = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Badge count={totalItems} size="small" showZero={false}>
      <Button
        type="text"
        icon={<ShoppingCartOutlined />}
        onClick={() => dispatch(toggleCart())}
        className="btn-cart"
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
        }}
      >
        Корзина
        <CaretDownOutlined style={{ fontSize: "12px" }} />
      </Button>
    </Badge>
  );
};

export default CartButton;
