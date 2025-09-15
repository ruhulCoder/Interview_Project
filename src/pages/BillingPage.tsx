import {
  Card,
  List,
  Space,
  Button,
  Divider,
  Typography,
  Popconfirm,
  InputNumber,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import { updateQuantity, clearCart, removeFromCart } from "../store/slices/cartSlice";

const { Title, Text } = Typography;

export const BillingPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((state) => state.cart);

  const tax = total * 0.18; // 18% GST
  const finalTotal = total + tax;

  const handleQuantityChange = (id: string, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleDelete = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const handlePayment = () => {
    dispatch(clearCart());
    navigate("/products");
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: "0 auto" }}>
      <Space style={{ marginBottom: 24 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/products")}
        >
          Back to Products
        </Button>
      </Space>

      <Card>
        <Title level={2}>Billing Summary</Title>

        <List
          dataSource={items}
          renderItem={(item) => (
            <List.Item
              actions={[
                <InputNumber
                  min={1}
                  value={item.quantity}
                  onChange={(value) =>
                    handleQuantityChange(item.product.id, value || 1)
                  }
                />,
                <Popconfirm
                  title="Remove this product from cart?"
                  onConfirm={() => handleDelete(item.product.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button
                    type="text"
                    icon={<DeleteOutlined style={{ color: "red" }} />}
                  />
                </Popconfirm>,
              ]}
            >
              <List.Item.Meta
                title={item.product.name}
                description={item.product.category}
                avatar={
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{ width: 50, height: 50, objectFit: "cover" }}
                  />
                }
              />

              <div>
                <Text strong>
                  ₹{(item.product.price * item.quantity).toLocaleString()}
                </Text>

                <br />

                <Text type="secondary">
                  ₹{item.product.price} × {item.quantity}
                </Text>
              </div>
            </List.Item>
          )}
        />

        <Divider />

        <div style={{ textAlign: "right" }}>
          <Space direction="vertical" size="small">
            <div>
              <Text>Subtotal: </Text>
              <Text strong>₹{total.toLocaleString()}</Text>
            </div>

            <div>
              <Text>Tax (18% GST): </Text>
              <Text strong>₹{tax.toLocaleString()}</Text>
            </div>

            <Divider style={{ margin: "8px 0" }} />
            
            <div>
              <Text style={{ fontSize: 18 }}>Total: </Text>
              <Text strong style={{ fontSize: "18px", color: "#1890ff" }}>
                ₹{finalTotal.toLocaleString()}
              </Text>
            </div>
          </Space>
        </div>

        <div style={{ marginTop: 24, textAlign: "center" }}>
          <Button
            type="primary"
            size="large"
            onClick={handlePayment}
            disabled={items.length === 0}
          >
            Complete Payment
          </Button>
        </div>
      </Card>
    </div>
  );
};
