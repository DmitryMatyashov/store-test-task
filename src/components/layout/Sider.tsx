import { AppstoreOutlined, AppleOutlined, SkinOutlined, LaptopOutlined } from "@ant-design/icons";
import { Layout, Menu, Typography } from "antd";
import type { MenuProps } from "antd";
import { useQueryParams } from "../../hooks/useQueryParams";

const { Sider: AntSider } = Layout;
const { Title } = Typography;

const Sider: React.FC = () => {
  const { getParams, updateParams } = useQueryParams();
  const filters = getParams();
  const selectedCategory = filters.category || "all";

  const handleCategoryChange = (category: string) => {
    const validCategory = category === "all" ? null : (category as "food" | "clothes" | "electronics");

    updateParams({
      category: validCategory,
      page: 1,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "all",
      icon: <AppstoreOutlined />,
      label: "Все товары",
    },
    {
      key: "food",
      icon: <AppleOutlined />,
      label: "Еда",
    },
    {
      key: "clothes",
      icon: <SkinOutlined />,
      label: "Одежда",
    },
    {
      key: "electronics",
      icon: <LaptopOutlined />,
      label: "Электроника",
    },
  ];

  return (
    <AntSider width={250} className="sider">
      <Title level={4} className="text-title sider-title">
        Категории
      </Title>

      <Menu
        mode="inline"
        selectedKeys={[selectedCategory]}
        items={menuItems}
        style={{
          border: "none",
          marginTop: "8px",
        }}
        onClick={(e) => handleCategoryChange(e.key as string)}
      />
    </AntSider>
  );
};

export default Sider;
