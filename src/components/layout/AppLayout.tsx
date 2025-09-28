import { Layout } from "antd";
import Header from "./Header";
import Sider from "./Sider";
import Content from "./Content";
import Cart from "../cart/Cart";

const AppLayout: React.FC = () => {
  return (
    <Layout>
      <Header />
      <Layout className="container main">
        <Sider />
        <Content />
      </Layout>
      <Cart />
    </Layout>
  );
};

export default AppLayout;
