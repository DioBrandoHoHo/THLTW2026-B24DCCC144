import React, { useState } from "react";
import { Table, Button, Input, Space, Card } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import adminDestinations from "../../mock/adminDestinations.json";

const Admin: React.FC = () => {
  const [data, setData] = useState(adminDestinations);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState<number>(0);

  const addNew = () => {
    if (!newName || !newPrice) return;
    const newItem = {
      id: Date.now(),
      name: newName,
      price: newPrice,
      rating: 3,
    };
    setData([...data, newItem]);
    setNewName("");
    setNewPrice(0);
  };

  const deleteItem = (id: number) => {
    setData(data.filter((d) => d.id !== id));
  };

  return (
    <div style={{ padding: 24 }}>
      <Card title="Quản trị điểm đến" bordered={false}>
        <Space style={{ marginBottom: 16 }}>
          <Input
            placeholder="Tên điểm đến"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Giá"
            value={newPrice}
            onChange={(e) => setNewPrice(Number(e.target.value))}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={addNew}>
            Thêm điểm đến
          </Button>
        </Space>
        <Table
          dataSource={data}
          rowKey="id"
          bordered
          columns={[
            { title: "Tên", dataIndex: "name" },
            { title: "Giá", dataIndex: "price" },
            { title: "Đánh giá", dataIndex: "rating" },
            {
              title: "Hành động",
              render: (_, record) => (
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => deleteItem(record.id)}
                >
                  Xóa
                </Button>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default Admin;
