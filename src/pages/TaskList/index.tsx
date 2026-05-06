import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, DatePicker, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTasks, Task } from '@/hooks/useTasks';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;

const TaskList: React.FC = () => {
	const { tasks, addTask, updateTask, deleteTask } = useTasks();
	const [searchText, setSearchText] = useState('');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingTask, setEditingTask] = useState<Task | null>(null);
	const [form] = Form.useForm();

	const showModal = (task?: Task) => {
		setEditingTask(task || null);
		if (task) {
			form.setFieldsValue({
				...task,
				deadline: task.deadline ? moment(task.deadline) : null,
				tags: Array.isArray(task.tags) ? task.tags.join(', ') : '',
			});
		} else {
			form.resetFields();
		}
		setIsModalVisible(true);
	};

	const handleCancel = () => {
		setIsModalVisible(false);
		form.resetFields();
	};

	const onFinish = (values: any) => {
		const taskData: Task = {
			id: editingTask ? editingTask.id : Date.now().toString(),
			title: values.title,
			description: values.description,
			deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : '',
			priority: values.priority,
			status: editingTask ? editingTask.status : 'Todo',
			tags: values.tags ? values.tags.split(',').map((t: string) => t.trim()) : [],
		};

		if (editingTask) {
			updateTask(taskData);
			message.success('Cập nhật task thành công');
		} else {
			addTask(taskData);
			message.success('Thêm task mới thành công');
		}
		setIsModalVisible(false);
	};

	const columns = [
		{
			title: 'Tên Task',
			dataIndex: 'title',
			key: 'title',
			onFilter: (value: any, record: Task) => record.title.toLowerCase().includes(String(value).toLowerCase()),
		},
		{
			title: 'Deadline',
			dataIndex: 'deadline',
			key: 'deadline',
			sorter: (a: Task, b: Task) => moment(a.deadline).unix() - moment(b.deadline).unix(),
		},
		{
			title: 'Mức độ',
			dataIndex: 'priority',
			key: 'priority',
			render: (priority: string) => {
				// Đã sửa từ let thành const để thỏa mãn ESLint prefer-const
				const color = priority === 'High' ? 'red' : priority === 'Medium' ? 'orange' : 'green';
				return <Tag color={color}>{priority}</Tag>;
			},
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			filters: [
				{ text: 'Cần làm', value: 'Todo' },
				{ text: 'Đang làm', value: 'InProgress' },
				{ text: 'Hoàn thành', value: 'Done' },
			],
			onFilter: (value: any, record: Task) => record.status === value,
			render: (status: string) => (
				<Tag color={status === 'Done' ? 'blue' : status === 'InProgress' ? 'purple' : 'default'}>
					{status === 'Todo' ? 'Cần làm' : status === 'InProgress' ? 'Đang làm' : 'Hoàn thành'}
				</Tag>
			),
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: Task) => (
				<Space size='middle'>
					<Button type='text' icon={<EditOutlined />} onClick={() => showModal(record)} />
					<Button
						type='text'
						danger
						icon={<DeleteOutlined />}
						onClick={() => {
							deleteTask(record.id);
							message.success('Đã xóa task');
						}}
					/>
				</Space>
			),
		},
	];

	const filteredTasks = tasks.filter((task) => task.title.toLowerCase().includes(searchText.toLowerCase()));

	return (
		<div style={{ padding: 24 }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
				<h2>Danh sách công việc</h2>
				<Space>
					<Input.Search
						placeholder='Tìm kiếm theo tên...'
						onSearch={(value) => setSearchText(value)}
						onChange={(e) => setSearchText(e.target.value)}
						style={{ width: 250 }}
					/>
					<Button type='primary' icon={<PlusOutlined />} onClick={() => showModal()}>
						Thêm Task
					</Button>
				</Space>
			</div>

			<Table columns={columns} dataSource={filteredTasks} rowKey='id' />

			<Modal
				title={editingTask ? 'Sửa Task' : 'Thêm Task Mới'}
				visible={isModalVisible}
				onCancel={handleCancel}
				footer={null}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name='title' label='Tên Task' rules={[{ required: true, message: 'Vui lòng nhập tên task!' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='description' label='Mô tả'>
						<TextArea rows={4} />
					</Form.Item>
					<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}>
						<DatePicker style={{ width: '100%' }} format='YYYY-MM-DD' />
					</Form.Item>
					<Form.Item name='priority' label='Mức độ ưu tiên' rules={[{ required: true }]}>
						<Select>
							<Option value='High'>Cao</Option>
							<Option value='Medium'>Trung bình</Option>
							<Option value='Low'>Thấp</Option>
						</Select>
					</Form.Item>
					<Form.Item name='tags' label='Tags (phân cách bằng dấu phẩy)'>
						<Input placeholder='VD: frontend, bug, api...' />
					</Form.Item>
					<Form.Item>
						<Button type='primary' htmlType='submit' style={{ width: '100%' }}>
							{editingTask ? 'Cập nhật' : 'Thêm mới'}
						</Button>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TaskList;
