import React, { useContext } from "react";
import { Card, Row, Col, Button, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import destinations from "../../mock/destinations.json";
import { TravelContext } from "../context/TravelContext";

const { Title } = Typography;

const Home: React.FC = () => {
  const ctx = useContext(TravelContext);

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Khám phá điểm đến</Title>
      <Row gutter={[16, 16]}>
        {destinations.map((d: any) => (
          <Col xs={24} sm={12} md={8} key={d.id}>
            <Card
              hoverable
              cover={<img alt={d.name} src={`/images/${d.image}`} style={{ height: 200, objectFit: "cover" }} />}
              actions={[
                <Button type="primary" icon={<PlusOutlined />} onClick={() => ctx?.addDestination(d)}>
                  Thêm vào lịch trình
                </Button>,
              ]}
            >
              <Card.Meta
                title={d.name}
                description={`Giá: ${d.price.toLocaleString()} VND`}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Home;
