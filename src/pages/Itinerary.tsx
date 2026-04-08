import React, { useState } from "react";
import { Button, List } from "antd";
// ✅ Import mock data
import destinations from "../../mock/destinations.json";


interface Destination {
  id: number;
  name: string;
  price: number;
}

const Itinerary: React.FC = () => {
  const [plan, setPlan] = useState<Destination[]>([]);

  const addDestination = (d: Destination) => {
    setPlan([...plan, d]);
  };

  const removeDestination = (id: number) => {
    setPlan(plan.filter((p) => p.id !== id));
  };

  const totalBudget = plan.reduce((sum, d) => sum + d.price, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>Lịch trình du lịch</h1>
      <h3>Điểm đến có sẵn</h3>
      <List
        dataSource={destinations}
        renderItem={(d: Destination) => (
          <List.Item
            actions={[<Button onClick={() => addDestination(d)}>Thêm</Button>]}
          >
            {d.name} - {d.price} VND
          </List.Item>
        )}
      />

      <h3>Lịch trình của bạn</h3>
      <List
        dataSource={plan}
        renderItem={(d: Destination) => (
          <List.Item
            actions={[<Button danger onClick={() => removeDestination(d.id)}>Xóa</Button>]}
          >
            {d.name} - {d.price} VND
          </List.Item>
        )}
      />

      <h3>Tổng ngân sách: {totalBudget} VND</h3>
    </div>
  );
};

export default Itinerary;
