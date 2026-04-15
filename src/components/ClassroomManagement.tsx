import React, { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';

const { Option } = Select;

export enum RoomType {
  THEORY = 'Lý thuyết',
  PRACTICE = 'Thực hành',
  HALL = 'Hội trường',
}

const INITIAL_MANAGERS = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Văn D'];

const INITIAL_DATA = [
  { id: 'P101', name: 'Phòng Lý thuyết 101', capacity: 45, type: RoomType.THEORY, manager: 'Nguyễn Văn A' },
  { id: 'P102', name: 'Phòng Thực hành Máy tính', capacity: 25, type: RoomType.PRACTICE, manager: 'Trần Thị B' },
  { id: 'HT1', name: 'Hội trường Lớn', capacity: 200, type: RoomType.HALL, manager: 'Lê Văn C' },
  { id: 'P201', name: 'Phòng Lý thuyết 201', capacity: 60, type: RoomType.THEORY, manager: 'Phạm Văn D' },
];

export default function ClassroomManagementComponent() {
  const [classrooms, setClassrooms] = useState(INITIAL_DATA);
  const [managers, setManagers] = useState(INITIAL_MANAGERS);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any>(null);
  const [form] = Form.useForm();

  // --- PHẦN TÌM KIẾM ĐÃ SỬA ---
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<string | undefined>(undefined);

  // Logic lọc dữ liệu cực nhạy: dùng useMemo để tự động tính toán lại khi searchText hoặc filterType thay đổi
  const filteredData = useMemo(() => {
    return classrooms.filter(item => {
      const searchLower = searchText.toLowerCase().trim();
      const matchSearch = 
        item.name.toLowerCase().includes(searchLower) || 
        item.id.toLowerCase().includes(searchLower);
      
      const matchType = filterType ? item.type === filterType : true;
      
      return matchSearch && matchType;
    });
  }, [classrooms, searchText, filterType]);

  const showModal = (room?: any) => {
    setEditingRoom(room || null);
    if (room) form.setFieldsValue(room);
    else form.resetFields();
    setIsModalVisible(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (editingRoom) {
        setClassrooms(classrooms.map((c) => (c.id === editingRoom.id ? { ...values, id: c.id } : c)));
        message.success('Cập nhật thành công');
      } else {
        if (classrooms.some(c => c.id === values.id)) {
          message.error('Mã phòng đã tồn tại!');
          return;
        }
        setClassrooms([...classrooms, values]);
        message.success('Thêm mới thành công');
      }
      // Tự động thêm quản lý mới vào danh sách nếu chưa có
      if (values.manager && !managers.includes(values.manager)) {
        setManagers([...managers, values.manager]);
      }
      setIsModalVisible(false);
    });
  };

  const handleDelete = (record: any) => {
    if (record.capacity >= 30) {
      message.error('Lỗi: Chỉ được xóa phòng dưới 30 chỗ!');
      return;
    }
    setClassrooms(classrooms.filter((c) => c.id !== record.id));
    message.success('Xóa thành công');
  };

  const columns = [
    { title: 'Mã', dataIndex: 'id', key: 'id', width: 100 },
    { title: 'Tên phòng', dataIndex: 'name', key: 'name' },
    { 
      title: 'Loại', 
      dataIndex: 'type', 
      key: 'type',
      render: (type: string) => {
        let color = type === RoomType.THEORY ? 'blue' : (type === RoomType.PRACTICE ? 'green' : 'orange');
        return <Tag color={color}>{type}</Tag>
      }
    },
    { title: 'Số chỗ', dataIndex: 'capacity', key: 'capacity', sorter: (a: any, b: any) => a.capacity - b.capacity },
    { title: 'Phụ trách', dataIndex: 'manager', key: 'manager' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => showModal(record)}>Sửa</Button>
          <Popconfirm title="Xóa phòng này?" onConfirm={() => handleDelete(record)} okText="Xóa" cancelText="Hủy">
            <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#fff', borderRadius: '8px' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ color: '#1890ff', marginBottom: 20 }}>QUẢN LÝ PHÒNG HỌC</h2>
        
        {/* THANH CÔNG CỤ TÌM KIẾM - ĐÃ FIX CHẠY NGAY TỨ THÌ */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: 16 }}>
          <Space>
            <Input 
              placeholder="Tìm mã hoặc tên..." 
              prefix={<SearchOutlined />} 
              style={{ width: 250 }} 
              value={searchText}
              onChange={e => setSearchText(e.target.value)} // Cập nhật state tìm kiếm ngay khi gõ
              allowClear
            />
            <Select 
              placeholder="Lọc theo loại" 
              style={{ width: 150 }} 
              value={filterType}
              onChange={value => setFilterType(value)} // Cập nhật loại phòng khi chọn
              allowClear
            >
              {Object.values(RoomType).map(t => <Option key={t} value={t}>{t}</Option>)}
            </Select>
          </Space>
          
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
            Thêm phòng mới
          </Button>
        </div>
      </div>

      {/* Bảng sử dụng nguồn dữ liệu đã qua lọc (filteredData) */}
      <Table 
        dataSource={filteredData} 
        columns={columns} 
        rowKey="id" 
        pagination={{ pageSize: 5 }}
        bordered
        size="middle"
      />

      <Modal 
        title={editingRoom ? "Chỉnh sửa thông tin phòng" : "Thêm phòng học mới"} 
        visible={isModalVisible} 
        onOk={handleSave} 
        onCancel={() => setIsModalVisible(false)}
        okText="Lưu lại"
        cancelText="Hủy bỏ"
        destroyOnClose // Giúp form reset sạch khi đóng
      >
        <Form form={form} layout="vertical">
          <Form.Item name="id" label="Mã phòng" rules={[{ required: true, message: 'Vui lòng nhập mã phòng!' }]}>
            <Input disabled={!!editingRoom} placeholder="Ví dụ: P101" />
          </Form.Item>
          <Form.Item name="name" label="Tên phòng" rules={[{ required: true, message: 'Vui lòng nhập tên phòng!' }]}>
            <Input placeholder="Ví dụ: Phòng thực hành 1" />
          </Form.Item>
          <Space style={{ display: 'flex' }} align="baseline">
            <Form.Item name="type" label="Loại phòng" rules={[{ required: true }]} style={{ width: 220 }}>
              <Select placeholder="Chọn loại">
                {Object.values(RoomType).map(t => <Option key={t} value={t}>{t}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="capacity" label="Số chỗ" rules={[{ required: true }]} style={{ width: 220 }}>
              <InputNumber min={10} max={200} style={{ width: '100%' }} />
            </Form.Item>
          </Space>
          <Form.Item name="manager" label="Người phụ trách" rules={[{ required: true, message: 'Vui lòng chọn hoặc gõ tên!' }]}>
            <Select 
              showSearch 
              placeholder="Chọn hoặc gõ tên mới trực tiếp"
              // Cho phép gõ tên mới
              onSearch={(val) => {
                if (val) form.setFieldsValue({ manager: val });
              }}
              filterOption={(input, option) => 
                (option?.children as any).toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {managers.map(m => <Option key={m} value={m}>{m}</Option>)}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}