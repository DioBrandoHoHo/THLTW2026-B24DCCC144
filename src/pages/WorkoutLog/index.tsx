import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, Popconfirm, Space, Tag, InputNumber } from 'antd';
import dayjs from 'dayjs';

const WorkoutLog: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('workouts');
    if (saved) setData(JSON.parse(saved));
    else {
      const mock = [{ id: '1', date: '2026-04-29', type: 'Cardio', duration: 45, calories: 300, status: 'Hoàn thành' }];
      setData(mock);
      localStorage.setItem('workouts', JSON.stringify(mock));
    }
  }, []);

  // Xử lý mở Modal Thêm
  const handleOpenAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Xử lý mở Modal Sửa
  const handleOpenEdit = (record: any) => {
    setEditingRecord(record);
    setIsModalOpen(true);
    // Ép React đợi Modal mở xong mới đổ dữ liệu vào Form
    setTimeout(() => {
      form.setFieldsValue({ ...record, date: dayjs(record.date) });
    }, 50);
  };

  // Hàm Lưu tuyệt đối không bị kẹt dữ liệu
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const formattedDate = values.date.format('YYYY-MM-DD');
      
      setData((prevData) => {
        let newData;
        if (editingRecord) {
          // Sửa
          newData = prevData.map(item => item.id === editingRecord.id ? { ...item, ...values, date: formattedDate } : item);
        } else {
          // Thêm mới
          newData = [{ ...values, id: Date.now().toString(), date: formattedDate }, ...prevData];
        }
        localStorage.setItem('workouts', JSON.stringify(newData));
        return newData;
      });

      setIsModalOpen(false);
    } catch (error) {
      console.log('Lỗi điền form:', error);
    }
  };

  const columns: any[] = [
    { title: 'Ngày', dataIndex: 'date', align: 'center' },
    { title: 'Loại', dataIndex: 'type', align: 'center', render: (t: string) => <Tag color="blue">{t}</Tag> },
    { title: 'Thời lượng (p)', dataIndex: 'duration', align: 'center' },
    { title: 'Calo', dataIndex: 'calories', align: 'center' },
    { title: 'Trạng thái', dataIndex: 'status', align: 'center', render: (s: string) => <Tag color={s === 'Hoàn thành' ? 'green' : 'red'}>{s}</Tag> },
    {
      title: 'Hành động',
      align: 'center',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => handleOpenEdit(record)}>Sửa</Button>
          <Popconfirm title="Xóa?" onConfirm={() => {
            setData(prev => {
              const nd = prev.filter(i => i.id !== record.id);
              localStorage.setItem('workouts', JSON.stringify(nd));
              return nd;
            });
          }}><Button type="link" danger>Xóa</Button></Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={handleOpenAdd} style={{ marginBottom: 16 }}>Thêm buổi tập</Button>
      <Table columns={columns} dataSource={data} rowKey="id" bordered />
      <Modal 
        title={editingRecord ? "Sửa buổi tập" : "Thêm buổi tập"} 
        open={isModalOpen} 
        onOk={handleSave} 
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Ngày" rules={[{ required: true }]} initialValue={dayjs()}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="type" label="Loại" rules={[{ required: true }]}><Select options={['Cardio', 'Strength', 'Yoga', 'HIIT'].map(v => ({ value: v, label: v }))} /></Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="calories" label="Calo"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="Hoàn thành"><Select options={[{ value: 'Hoàn thành', label: 'Hoàn thành' }, { value: 'Bỏ lỡ', label: 'Bỏ lỡ' }]} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default WorkoutLog;