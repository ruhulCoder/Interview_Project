import { Layout, Button, Badge } from "antd";
import { toggleCart } from "../store/slices/cartSlice";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const { Header } = Layout;

export const AppHeader = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.cart);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Header
      style={{
        display: "flex",
        padding: "0 24px",
        background: "#fff",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            display: "flex",
            marginRight: 12,
            alignItems: "center",
            background: "#6366f1",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 2,
              background: "#fff",
            }}
          />
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 24,
            fontWeight: "bold",
            color: "#6366f1",
          }}
        >
          Estetica
        </h1>
      </div>

      <Badge count={totalItems} showZero={false}>
        <Button
          type="text"
          size="large"
          icon={<ShoppingCartOutlined />}
          onClick={() => dispatch(toggleCart())}
        />
      </Badge>
    </Header>
  );
};
