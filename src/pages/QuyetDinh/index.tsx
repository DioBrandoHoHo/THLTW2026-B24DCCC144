import React, { useState } from 'react';
import { Card, Input, Button, Typography, Form } from 'antd';
import { saveData, loadData } from '@/utils/storage';

const { Title } = Typography;

export default function QuyetDinhPage() {
  const [list, setList] = useState<any[]>(
    loadData('quyetdinh') || []
  );

  const [form] = Form.useForm();

  const add = (values: any) => {
    const newList = [...list, { ...values, id: Date.now(), luotTraCuu: 0 }];
    setList(newList);
    saveData('quyetdinh', newList);
    form.resetFields();
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Quyết định</Title>

      <Card style={{ marginBottom: 20 }}>
        <Form form={form} layout="vertical" onFinish={add}>
          <Form.Item name="soQD" label="Số QĐ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="ngay" label="Ngày">
            <Input type="date" />
          </Form.Item>

          <Form.Item name="trichYeu" label="Trích yếu">
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Thêm
          </Button>
        </Form>
      </Card>

      {list.map(i => (
        <Card key={i.id} style={{ marginBottom: 10 }}>
          <b>{i.soQD}</b> - {i.trichYeu} <br />
          Lượt tra cứu: {i.luotTraCuu}
        </Card>
      ))}
    </div>
  );
}