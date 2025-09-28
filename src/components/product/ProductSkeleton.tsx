import React from "react";
import { Skeleton, Card, Row, Col } from "antd";

const ProductSkeleton: React.FC = () => {
  return (
    <Row gutter={[16, 16]}>
      {Array.from({ length: 8 }).map((_, index) => (
        <Col xs={24} sm={12} md={8} lg={6} key={index}>
          <Card
            hoverable
            style={{
              height: 450,
              display: "flex",
              flexDirection: "column",
              borderRadius: 8,
              cursor: "default",
            }}
            bodyStyle={{
              padding: 0,
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Skeleton.Image
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
              }}
              active
            />

            <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "24px 24px 18px" }}>
              <Skeleton.Button
                active
                size="small"
                style={{
                  width: 60,
                  height: 22,
                  marginBottom: 8,
                  borderRadius: 4,
                }}
              />

              <Skeleton
                active
                paragraph={{
                  rows: 1,
                  width: "100%",
                }}
                title={false}
                style={{ flex: 1, marginBottom: 8, height: 56 }}
              />

              <Skeleton
                active
                paragraph={{
                  rows: 2,
                  width: "100%",
                }}
                title={false}
                style={{ flex: 1, marginBottom: 12, height: 44 }}
              />

              <Skeleton.Button
                active
                size="large"
                style={{
                  width: 100,
                  height: 24,
                }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 18 }}>
              <Skeleton.Button
                active
                size="small"
                style={{
                  width: 120,
                  height: 28,
                  alignItems: "center",
                }}
              />
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default ProductSkeleton;
