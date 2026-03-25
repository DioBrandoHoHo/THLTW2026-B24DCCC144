import React, { useState } from 'react';
import { Input, Button, Card, Form, Typography, Space } from 'antd';
import { saveData, loadData } from '@/utils/storage';

const { Title } = Typography;

export default function VanBangPage() {
  const [fields] = useState(loadData('truongthongtin') || []);
  const [list, setList] = useState<any[]>(loadData('vanbang') || []);
  const [form] = Form.useForm();

  const [editingId, setEditingId] = useState<number | null>(null);

  // ➕ Thêm hoặc sửa
  const handleSubmit = (values: any) => {
    if (editingId) {
      // sửa
      const newList = list.map(item =>
        item.id === editingId ? { ...item, ...values } : item
      );
      setList(newList);
      saveData('vanbang', newList);
      setEditingId(null);
    } else {
      // thêm
      const newItem = {
        ...values,
        id: Date.now(),
        soVaoSo: list.length + 1,
      };
      const newList = [...list, newItem];
      setList(newList);
      saveData('vanbang', newList);
    }

    form.resetFields();
  };

  const handleEdit = (item: any) => {
    form.setFieldsValue(item);
    setEditingId(item.id);
  };

  const handleDelete = (id: number) => {
    const newList = list.filter(item => item.id !== id);
    setList(newList);
    saveData('vanbang', newList);
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>
        {editingId ? 'Sửa văn bằng' : 'Thêm văn bằng'}
      </Title>

      <Card style={{ marginBottom: 20 }}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="msv" label="MSV" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="hoTen" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="soHieu" label="Số hiệu">
            <Input />
          </Form.Item>

          {fields.map((f: any) => (
            <Form.Item key={f.id} name={f.ten} label={f.ten}>
              <Input />
            </Form.Item>
          ))}

          <Button type="primary" htmlType="submit">
            {editingId ? 'Cập nhật' : 'Thêm'}
          </Button>
        </Form>
      </Card>

      <Title level={4}>Danh sách</Title>

      {list.map(item => (
        <Card key={item.id} style={{ marginBottom: 10 }}>
          <b>{item.hoTen}</b> - {item.soHieu} <br />
          MSV: {item.msv} <br />
          Số vào sổ: {item.soVaoSo}

          <br /><br />

          <Space>
            <Button type="primary" onClick={() => handleEdit(item)}>
              Sửa
            </Button>
            <Button danger onClick={() => handleDelete(item.id)}>
              Xóa
            </Button>
          </Space>
        </Card>
      ))}
    </div>
  );
}