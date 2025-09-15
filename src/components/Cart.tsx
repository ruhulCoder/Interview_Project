import {
  List,
  Space,
  Empty,
  Drawer,
  Button,
  Divider,
  Typography,
  InputNumber,
} from "antd";
import {
  setCartOpen,
  updateQuantity,
  removeFromCart,
} from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { DeleteOutlined, ShoppingOutlined } from "@ant-design/icons";

const { Text, Title } = Typography;

export const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, isOpen, total } = useAppSelector((state) => state.cart);

  const handleQuantityChange = (id: string, quantity: number) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleCheckout = () => {
    dispatch(setCartOpen(false));
    navigate("/billing");
  };

  return (
    <Drawer
      width={400}
      open={isOpen}
      placement="right"
      title="Shopping Cart"
      onClose={() => dispatch(setCartOpen(false))}
    >
      {items.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Your cart is empty"
        />
      ) : (
        <>
          <List
            dataSource={items}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => dispatch(removeFromCart(item.product.id))}
                  />,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: 4,
                        objectFit: "cover",
                      }}
                    />
                  }
                  title={
                    <div style={{ fontSize: 14 }}>{item.product.name}</div>
                  }
                  description={
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {item.product.category}
                      </Text>

                      <br />

                      <Space>
                        <Text strong>
                          ₹{item.product.price.toLocaleString()}
                        </Text>
                        
                        <InputNumber
                          min={1}
                          size="small"
                          value={item.quantity}
                          style={{ width: 60 }}
                          onChange={(value) =>
                            handleQuantityChange(item.product.id, value || 1)
                          }
                        />
                      </Space>
                    </div>
                  }
                />
              </List.Item>
            )}
          />

          <Divider />

          <div style={{ textAlign: "center" }}>
            <Title level={4} style={{ margin: "16px 0" }}>
              Total: ₹{total.toLocaleString()}
            </Title>

            <Button
              block
              size="large"
              type="primary"
              icon={<ShoppingOutlined />}
              onClick={handleCheckout}
            >
              Checkout
            </Button>
          </div>
        </>
      )}
    </Drawer>
  );
};
