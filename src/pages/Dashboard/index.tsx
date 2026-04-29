import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Timeline, Empty } from 'antd';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ total: 0, calories: 0, streak: 5, goalProgress: 75 });
  const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);

  useEffect(() => {
    // Khởi tạo dữ liệu mẫu nếu chưa có gì
    if (!localStorage.getItem('workouts')) {
      const mockWorkouts = [
        { id: 'm1', date: '2026-04-25', type: 'Strength', calories: 450, notes: 'Tập ngực tại phòng gym' },
        { id: 'm2', date: '2026-04-26', type: 'Cardio', calories: 300, notes: 'Chạy bộ công viên' },
        { id: 'm3', date: '2026-04-28', type: 'HIIT', calories: 500, notes: 'Đốt mỡ cường độ cao' },
      ];
      localStorage.setItem('workouts', JSON.stringify(mockWorkouts));
    }

    const workoutData = JSON.parse(localStorage.getItem('workouts') || '[]');
    const goalData = JSON.parse(localStorage.getItem('goals') || '[]');
    
    const total = workoutData.length;
    const calories = workoutData.reduce((sum: number, item: any) => sum + (Number(item.calories) || 0), 0);
    const avgGoal = goalData.length > 0 
      ? Math.round(goalData.reduce((sum: number, g: any) => sum + (g.currentValue / g.targetValue * 100), 0) / goalData.length)
      : 75; // Mặc định 75% nếu chưa có mục tiêu

    setStats({ total, calories, streak: total > 0 ? 5 : 0, goalProgress: avgGoal });
    setRecentWorkouts(workoutData.slice(-5).reverse());
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]}>
        <Col span={6}><Card><Statistic title="Tổng buổi tập (Tháng)" value={stats.total} valueStyle={{ color: '#3f51b5' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Tổng Calo đã đốt" value={stats.calories} suffix="kcal" valueStyle={{ color: '#cf1322' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Streak (Ngày)" value={stats.streak} valueStyle={{ color: '#3fbbfe' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Mục tiêu hoàn thành" value={stats.goalProgress} suffix="%" valueStyle={{ color: '#389e0d' }} /></Card></Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={12}>
          <Card title="Số buổi tập theo tuần" style={{ height: 300 }}><Empty description="Biểu đồ đang tải..." /></Card>
        </Col>
        <Col span={12}>
          <Card title="Sự thay đổi cân nặng" style={{ height: 300 }}><Empty description="Biểu đồ đang tải..." /></Card>
        </Col>
      </Row>

      <Card title="5 buổi tập gần nhất (Timeline)" style={{ marginTop: 24 }}>
        {recentWorkouts.length > 0 ? (
          <Timeline items={recentWorkouts.map((item: any) => ({
            children: `${item.date}: ${item.type} - ${item.calories} kcal (${item.notes || 'Duy trì phong độ'})`
          }))} />
        ) : <Empty />}
      </Card>
    </div>
  );
};

export default Dashboard; 