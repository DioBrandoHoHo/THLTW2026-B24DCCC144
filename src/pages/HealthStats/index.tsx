import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, InputNumber, DatePicker, Popconfirm, Tag } from 'antd';
import dayjs from 'dayjs';

const HealthStats: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('health_stats');
    if (saved) setData(JSON.parse(saved));
    else {
      const mock = [{ id: '1', date: '2026-04-29', weight: 70, height: 175, bmi: 22.9, heartRate: 70 }];
      setData(mock);
      localStorage.setItem('health_stats', JSON.stringify(mock));
    }
  }, []);

  const handleOpenAdd = () => {
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const bmi = parseFloat((values.weight / ((values.height / 100) ** 2)).toFixed(1));
      
      setData((prevData) => {
        const newData = [{ ...values, id: Date.now().toString(), date: values.date.format('YYYY-MM-DD'), bmi }, ...prevData];
        localStorage.setItem('health_stats', JSON.stringify(newData));
        return newData;
      });
      setIsModalOpen(false);
    } catch (error) {}
  };

  const columns: any[] = [
    { title: 'Ngày', dataIndex: 'date', align: 'center' },
    { title: 'Cân nặng (kg)', dataIndex: 'weight', align: 'center' },
    { title: 'Chiều cao (cm)', dataIndex: 'height', align: 'center' },
    { title: 'BMI', dataIndex: 'bmi', align: 'center', render: (val: number) => <Tag color={val < 25 ? 'green' : 'red'}>{val}</Tag> },
    { title: 'Nhịp tim', dataIndex: 'heartRate', align: 'center' },
    {
      title: 'Hành động', align: 'center', render: (_: any, r: any) => (
        <Popconfirm title="Xóa?" onConfirm={() => {
          setData(prev => {
            const nd = prev.filter(i => i.id !== r.id);
            localStorage.setItem('health_stats', JSON.stringify(nd));
            return nd;
          });
        }}><Button type="link" danger>Xóa</Button></Popconfirm>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={handleOpenAdd} style={{ marginBottom: 16 }}>Thêm chỉ số</Button>
      <Table columns={columns} dataSource={data} rowKey="id" bordered />
      <Modal title="Nhập chỉ số" open={isModalOpen} onOk={handleSave} onCancel={() => setIsModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Ngày" initialValue={dayjs()} rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="heartRate" label="Nhịp tim (bpm)"><InputNumber style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default HealthStats;