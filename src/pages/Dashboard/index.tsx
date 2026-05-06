import React from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useTasks } from '@/hooks/useTasks';
import dayjs from 'dayjs';

const Dashboard: React.FC = () => {
	const { tasks } = useTasks();

	const totalTasks = tasks.length;
	const completedTasks = tasks.filter((t) => t.status === 'Done').length;
	const overdueTasks = tasks.filter((t) => t.status !== 'Done' && dayjs(t.deadline).isBefore(dayjs(), 'day')).length;

	return (
		<div style={{ padding: 24 }}>
			<h2>Dashboard Quản Lý Công Việc</h2>
			<Row gutter={16} style={{ marginTop: 24 }}>
				<Col span={8}>
					<Card>
						<Statistic title='Tổng số Task' value={totalTasks} prefix={<UnorderedListOutlined />} />
					</Card>
				</Col>
				<Col span={8}>
					<Card>
						<Statistic
							title='Đã hoàn thành'
							value={completedTasks}
							valueStyle={{ color: '#3f8600' }}
							prefix={<CheckCircleOutlined />}
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card>
						<Statistic
							title='Quá hạn'
							value={overdueTasks}
							valueStyle={{ color: '#cf1322' }}
							prefix={<ClockCircleOutlined />}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default Dashboard;
