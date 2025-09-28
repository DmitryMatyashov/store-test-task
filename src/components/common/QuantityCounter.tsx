import { Button } from "antd";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../../store/slices/cartSlice";

interface QuantityCounterProps {
  itemId: string;
  itemQuantity: number;
}

const QuantityCounter: React.FC<QuantityCounterProps> = ({ itemId, itemQuantity }) => {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(itemId));
    } else {
      dispatch(updateQuantity({ id: itemId, quantity: newQuantity }));
    }
  };

  const handleIncrement = () => handleQuantityChange(itemQuantity + 1);
  const handleDecrement = () => handleQuantityChange(itemQuantity - 1);

  return (
    <>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Button
          icon={<MinusOutlined />}
          size="small"
          type="primary"
          ghost
          onClick={handleDecrement}
          disabled={itemQuantity <= 0}
          className="quantity-btn quantity-btn-left"
        />

        <div className="quantity-display">{itemQuantity}</div>

        <Button
          icon={<PlusOutlined />}
          size="small"
          type="primary"
          ghost
          onClick={handleIncrement}
          disabled={itemQuantity >= 99}
          className="quantity-btn quantity-btn-right"
        />
      </div>
    </>
  );
};

export default QuantityCounter;
