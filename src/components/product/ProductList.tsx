import { Alert, Col, Pagination, Row } from "antd";
import { useQueryParams } from "../../hooks/useQueryParams";
import { useGetProductsQuery } from "../../store/api/productsApi";
import ProductSkeleton from "./ProductSkeleton";
import ProductItem from "./ProductItem";
import Filters from "./Filters";
import { useProductFilters } from "../../hooks/useProductFilters";

const ProductList: React.FC = () => {
  const { getParams, updateParams } = useQueryParams();
  const filters = getParams();

  const { data, error, isLoading } = useGetProductsQuery();

  const { products, totalCount, currentPage } = useProductFilters(data || [], filters);

  const handlePageChange = (page: number) => {
    updateParams({ page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) {
    return (
      <Alert
        message={<div className="alert-error">Ошибка загрузки товаров</div>}
        type="error"
        style={{
          width: "100%",
        }}
      />
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <Filters></Filters>
      {isLoading ? (
        <ProductSkeleton />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {products.map((product) => (
              <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                <ProductItem product={product} />
              </Col>
            ))}
          </Row>

          {data && totalCount > (filters.limit || 12) && (
            <div className="pagination">
              <Pagination
                current={currentPage || 1}
                total={totalCount}
                pageSize={filters.limit || 12}
                onChange={handlePageChange}
                showSizeChanger={false}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;
