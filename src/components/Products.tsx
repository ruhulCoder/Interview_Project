import type { Product } from '../interface';
import { addToCart } from '../store/slices/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import { Card, Button, Tag, Input, Space, Pagination, Row, Col } from 'antd';
import { setCurrentPage, setSearchQuery, setSelectedCategory } from '../store/slices/productSlice';

const { Meta } = Card;

const categories = [
  'Message Therapy',
  'Hair Cut Wash & Style',
  'Nail Bar',
  'Manicure & Pedicure'
];

export const Products = () => {
  const dispatch = useAppDispatch();
  const { 
    paginatedProducts, 
    filteredProducts,
    searchQuery, 
    selectedCategory,
    currentPage,
    itemsPerPage
  } = useAppSelector(state => state.products);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  const handleCategoryChange = (category: string) => {
    dispatch(setSelectedCategory(selectedCategory === category ? '' : category));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 'bold', margin: 0 }}>Products</h2>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Input
          size="large"
          value={searchQuery}
          prefix={<SearchOutlined />}
          placeholder="Search for products..."
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>

      <div style={{ marginBottom: 24 }}>
        <Space wrap>
          <Tag.CheckableTag
            checked={selectedCategory === ''}
            onChange={() => dispatch(setSelectedCategory(''))}
          >
            All Categories
          </Tag.CheckableTag>
          
          {categories.map((category) => (
            <Tag.CheckableTag
              key={category}
              checked={selectedCategory === category}
              onChange={() => handleCategoryChange(category)}
            >
              {category}
            </Tag.CheckableTag>
          ))}
        </Space>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {paginatedProducts.map((product) => (
          <Col xs={12} sm={8} md={6} lg={6} xl={6} key={product.id}>
            <Card
              hoverable
              cover={
                <div style={{ height: 200, overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              }
              actions={[
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => handleAddToCart(product)}
                >
                  Add
                </Button>
              ]}
            >
              <Meta
                title={
                  <div style={{ fontSize: 14, lineHeight: 1.4 }}>
                    {product.name}
                  </div>
                }
                description={
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: 16, color: '#000' }}>
                      ₹{product.price.toLocaleString()}
                    </div>
                    <Tag color="blue" style={{ marginTop: 4 }}>
                      {product.category}
                    </Tag>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {filteredProducts.length > itemsPerPage && (
        <div style={{ textAlign: 'center' }}>
          <Pagination
            current={currentPage}
            total={filteredProducts.length}
            pageSize={itemsPerPage}
            onChange={handlePageChange}
            showSizeChanger={false}
            showQuickJumper
            showTotal={(total, range) => 
              `${range[0]}-${range[1]} of ${total} products`
            }
          />
        </div>
      )}

      {paginatedProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48 }}>
          <p>No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}