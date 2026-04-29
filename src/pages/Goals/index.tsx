import React, { useState, useEffect } from 'react';
import { Card, Progress, Row, Col, Button, Modal, Form, Input, InputNumber, DatePicker, Tag, Popconfirm } from 'antd';
import dayjs from 'dayjs';

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('goals');
    if (saved) setGoals(JSON.parse(saved));
    else {
      const mock = [{ id: '1', title: 'Giảm cân', target: 65, current: 70, deadline: '2026-06-01' }];
      setGoals(mock);
      localStorage.setItem('goals', JSON.stringify(mock));
    }
  }, []);

  const handleOpenAdd = () => {
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setData((prev) => {
        const newGoals = [{ ...values, id: Date.now().toString(), deadline: values.deadline.format('YYYY-MM-DD'), current: values.startValue || 0 }, ...prev];
        localStorage.setItem('goals', JSON.stringify(newGoals));
        return newGoals;
      });
      setIsModalOpen(false);
    } catch (e) {}
  };

  const updateProgress = (id: string, newVal: number) => {
    setData((prev) => {
      const updated = prev.map(g => g.id === id ? { ...g, current: newVal } : g);
      localStorage.setItem('goals', JSON.stringify(updated));
      return updated;
    });
  };

  // Helper cho setData ở trang này (để dùng chung tên hàm)
  const setData = setGoals;

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={handleOpenAdd} style={{ marginBottom: 24 }}>Thêm mục tiêu</Button>
      <Row gutter={[16, 16]}>
        {goals.map(g => {
          const percent = Math.min(100, Math.round((g.current / g.target) * 100)) || 0;
          return (
            <Col span={8} key={g.id}>
              <Card title={g.title} bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} extra={<Popconfirm title="Xóa?" onConfirm={() => {
                setData(prev => {
                  const nd = prev.filter(i => i.id !== g.id);
                  localStorage.setItem('goals', JSON.stringify(nd));
                  return nd;
                });
              }}><Button type="link" danger>Xóa</Button></Popconfirm>}>
                <Progress percent={percent} status="active" />
                <div style={{ marginTop: 15, display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tiến độ:</span>
                  <span><InputNumber size="small" value={g.current} onChange={(v) => updateProgress(g.id, v || 0)} /> / {g.target}</span>
                </div>
                <div style={{ marginTop: 10 }}><Tag color="orange">Hạn: {g.deadline}</Tag></div>
              </Card>
            </Col>
          );
        })}
      </Row>
      <Modal title="Mục tiêu mới" open={isModalOpen} onOk={handleSave} onCancel={() => setIsModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Tên mục tiêu" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="target" label="Con số mục tiêu" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="startValue" label="Con số hiện tại" initialValue={0}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="deadline" label="Ngày hết hạn" initialValue={dayjs()}><DatePicker style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default Goals;