import { Layout } from "antd";
import { Cart } from "../components/Cart";
import { Products } from "../components/Products";
import { AppHeader } from "../components/AppHeader";

const { Content } = Layout;

export const ProductsPage = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppHeader />
      <Content>
        <Products />
      </Content>
      <Cart />
    </Layout>
  );
};
