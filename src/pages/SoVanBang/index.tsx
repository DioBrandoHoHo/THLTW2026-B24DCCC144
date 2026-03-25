import React, { useState } from 'react';
import { Card, Input, Button, Typography, Space } from 'antd';
import { saveData, loadData } from '@/utils/storage';

const { Title } = Typography;

export default function SoVanBangPage() {
  const [list, setList] = useState<any[]>(
    loadData('sovanbang') || []
  );
  const [nam, setNam] = useState('');

  const add = () => {
    if (!nam) return;
    const newList = [...list, { id: Date.now(), nam, soHienTai: 0 }];
    setList(newList);
    saveData('sovanbang', newList);
    setNam('');
  };

  const reset = (id: number) => {
    const newList = list.map(i =>
      i.id === id ? { ...i, soHienTai: 0 } : i
    );
    setList(newList);
    saveData('sovanbang', newList);
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Sổ văn bằng</Title>

      <Card style={{ marginBottom: 20 }}>
        <Space>
          <Input
            placeholder="Nhập năm"
            value={nam}
            onChange={e => setNam(e.target.value)}
          />
          <Button type="primary" onClick={add}>
            Thêm
          </Button>
        </Space>
      </Card>

      {list.map(item => (
        <Card key={item.id} style={{ marginBottom: 10 }}>
          <b>Năm {item.nam}</b> - Số hiện tại: {item.soHienTai}
          <br />
          <Button danger onClick={() => reset(item.id)}>
            Reset
          </Button>
        </Card>
      ))}
    </div>
  );
}