import { ShoppingOutlined } from "@ant-design/icons";
import { Button, Layout, Typography } from "antd";
import CartButton from "../cart/CartButton";
import { useNavigate } from "react-router-dom";

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/", { replace: true });
  };

  return (
    <AntHeader className="header">
      <div className="container header-container">
        <div className="header-logo">
          <Button type="text" onClick={handleLogoClick}>
            <ShoppingOutlined className="logo" />
            <Title
              level={3}
              className="text-title text-title-white"
              style={{
                margin: 0,
                marginLeft: 8,
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              Магазин
            </Title>
          </Button>
        </div>
        <CartButton />
      </div>
    </AntHeader>
  );
};

export default Header;
