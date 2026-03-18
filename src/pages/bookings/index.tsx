import React, { useState } from 'react';
import {
  Card,
  Form,
  Select,
  DatePicker,
  TimePicker,
  Button,
  Table,
  Tag,
} from 'antd';
import dayjs from 'dayjs';
import { isTimeConflict } from '@/utils/bookingHelper';

const { Option } = Select;

const createId = () => Date.now().toString();

export default function BookingPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [form] = Form.useForm();

  const employees = [
    { id: 'e1', name: 'Nhân viên A' },
    { id: 'e2', name: 'Nhân viên B' },
  ];

  const services = [
    { id: 's1', name: 'Cắt tóc', price: 100000, duration: 30 },
    { id: 's2', name: 'Spa', price: 200000, duration: 60 },
  ];

  // 👉 ĐẶT LỊCH
  const handleSubmit = (values: any) => {
    const service = services.find((s) => s.id === values.service);

    if (!service) return;

    const newBooking = {
      id: createId(),
      employeeId: values.employee,
      serviceId: values.service,
      date: values.date.format('YYYY-MM-DD'),
      time: values.time.format('HH:mm'),
      duration: service.duration,
      price: service.price,
      status: 'Chờ duyệt',
    };

    if (isTimeConflict(newBooking, bookings)) {
      alert('Trùng lịch!');
      return;
    }

    setBookings([...bookings, newBooking]);
    form.resetFields();
  };

  // 👉 ĐÁNH GIÁ
  const handleRating = (record: any) => {
    const rating = prompt('Nhập số sao (1-5):');
    const comment = prompt('Nhận xét:');

    if (!rating) return;

    const updated = bookings.map((b) =>
      b.id === record.id
        ? {
            ...b,
            rating: Number(rating),
            comment,
            status: 'Hoàn thành',
          }
        : b
    );

    setBookings(updated);
  };

  // 👉 CỘT TABLE
  const columns = [
    {
      title: 'Nhân viên',
      dataIndex: 'employeeId',
    },
    {
      title: 'Dịch vụ',
      dataIndex: 'serviceId',
    },
    {
      title: 'Ngày',
      dataIndex: 'date',
    },
    {
      title: 'Giờ',
      dataIndex: 'time',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      render: (price: number) => `${price}đ`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status: string) => {
        if (status === 'Hoàn thành') return <Tag color="green">Hoàn thành</Tag>;
        return <Tag color="blue">{status}</Tag>;
      },
    },
    {
      title: 'Đánh giá',
      render: (_: any, record: any) =>
        record.rating ? (
          <span>
            ⭐ {record.rating} - {record.comment}
          </span>
        ) : (
          <Button onClick={() => handleRating(record)}>Đánh giá</Button>
        ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      {/* 🔥 THỐNG KÊ */}
      <Card title="Thống kê" style={{ marginBottom: 20 }}>
        <p>Tổng lịch: {bookings.length}</p>
        <p>
          Tổng doanh thu:{' '}
          {bookings.reduce((sum, b) => sum + (b.price || 0), 0)}đ
        </p>
      </Card>

      {/* 📌 FORM */}
      <Card title="Đặt lịch" style={{ marginBottom: 20 }}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="employee"
            label="Nhân viên"
            rules={[{ required: true }]}
          >
            <Select placeholder="Chọn nhân viên">
              {employees.map((e) => (
                <Option key={e.id} value={e.id}>
                  {e.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="service"
            label="Dịch vụ"
            rules={[{ required: true }]}
          >
            <Select placeholder="Chọn dịch vụ">
              {services.map((s) => (
                <Option key={s.id} value={s.id}>
                  {s.name} - {s.price}đ
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="date"
            label="Ngày"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="time"
            label="Giờ"
            rules={[{ required: true }]}
          >
            <TimePicker style={{ width: '100%' }} format="HH:mm" />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Đặt lịch
          </Button>
        </Form>
      </Card>

      {/* 📋 DANH SÁCH */}
      <Card title="Danh sách lịch">
        <Table
          dataSource={bookings}
          columns={columns}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
}