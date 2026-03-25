import React, { useEffect, useState } from 'react';
import { Input, Button, Card, Typography, Row, Col, message } from 'antd';
import { loadData, saveData } from '@/utils/storage';

const { Title } = Typography;

export default function TraCuuPage() {
  const [data, setData] = useState<any[]>([]);
  const [filters, setFilters] = useState<any>({});
  const [result, setResult] = useState<any[]>([]);

  useEffect(() => {
    setData(loadData('vanbang') || []);
  }, []);

  const search = () => {
    const count = Object.values(filters).filter(v => v).length;

    if (count < 2) {
      message.error('Nhập ít nhất 2 điều kiện!');
      return;
    }

    const res = data.filter(v =>
      (!filters.msv || v.msv?.includes(filters.msv)) &&
      (!filters.hoTen || v.hoTen?.includes(filters.hoTen)) &&
      (!filters.soHieu || v.soHieu?.includes(filters.soHieu))
    );

    setResult(res);

    const qdList = loadData('quyetdinh') || [];
    const updated = qdList.map((q: any) => ({
      ...q,
      luotTraCuu: (q.luotTraCuu || 0) + 1,
    }));
    saveData('quyetdinh', updated);
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Tra cứu văn bằng</Title>

      <Card style={{ marginBottom: 20 }}>
        <Row gutter={16}>
          <Col span={8}>
            <Input placeholder="MSV" onChange={e => setFilters({ ...filters, msv: e.target.value })} />
          </Col>
          <Col span={8}>
            <Input placeholder="Họ tên" onChange={e => setFilters({ ...filters, hoTen: e.target.value })} />
          </Col>
          <Col span={8}>
            <Input placeholder="Số hiệu" onChange={e => setFilters({ ...filters, soHieu: e.target.value })} />
          </Col>
        </Row>

        <Button type="primary" style={{ marginTop: 16 }} onClick={search}>
          Tìm kiếm
        </Button>
      </Card>

      <Title level={4}>Kết quả</Title>

      {result.map(item => (
        <Card key={item.id} style={{ marginBottom: 10 }}>
          <b>{item.hoTen}</b> - {item.soHieu} <br />
          MSV: {item.msv}
        </Card>
      ))}
    </div>
  );
}