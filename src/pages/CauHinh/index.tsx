import React, { useState } from 'react';
import { Card, Input, Button, Typography, Select, Space } from 'antd';
import { saveData, loadData } from '@/utils/storage';

const { Title } = Typography;

export default function CauHinhPage() {
  const [list, setList] = useState<any[]>(
    loadData('truongthongtin') || []
  );

  const [ten, setTen] = useState('');
  const [kieu, setKieu] = useState('string');

  const add = () => {
    const newList = [...list, { id: Date.now(), ten, kieu }];
    setList(newList);
    saveData('truongthongtin', newList);
    setTen('');
  };

  const remove = (id: number) => {
    const newList = list.filter(i => i.id !== id);
    setList(newList);
    saveData('truongthongtin', newList);
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Cấu hình biểu mẫu</Title>

      <Card style={{ marginBottom: 20 }}>
        <Space>
          <Input placeholder="Tên field" value={ten} onChange={e => setTen(e.target.value)} />

          <Select value={kieu} onChange={setKieu} style={{ width: 120 }}>
            <Select.Option value="string">String</Select.Option>
            <Select.Option value="number">Number</Select.Option>
            <Select.Option value="date">Date</Select.Option>
          </Select>

          <Button type="primary" onClick={add}>
            Thêm
          </Button>
        </Space>
      </Card>

      {list.map(i => (
        <Card key={i.id} style={{ marginBottom: 10 }}>
          {i.ten} - {i.kieu}
          <br />
          <Button danger onClick={() => remove(i.id)}>
            Xóa
          </Button>
        </Card>
      ))}
    </div>
  );
}