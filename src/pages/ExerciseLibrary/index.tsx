import React, { useState } from 'react';
import { Card, Row, Col, Tag, Input, Select, Space, Empty } from 'antd';

const ExerciseLibrary: React.FC = () => {
  const exercises = [
    { id: '1', name: 'Push Up', muscle: 'Ngực', level: 'Trung bình', desc: 'Hít đất cơ bản phát triển ngực và tay sau.', cal: 300 },
    { id: '2', name: 'Squat', muscle: 'Chân', level: 'Dễ', desc: 'Bài tập chân mông giúp săn chắc phần dưới.', cal: 400 },
    { id: '3', name: 'Pull Up', muscle: 'Lưng', level: 'Khó', desc: 'Kéo xà đơn phát triển cơ xô rộng.', cal: 350 },
    { id: '4', name: 'Plank', muscle: 'Cơ bụng', level: 'Dễ', desc: 'Giữ tư thế thẳng người để siết cơ bụng.', cal: 200 },
    { id: '5', name: 'Deadlift', muscle: 'Toàn thân', level: 'Khó', desc: 'Bài tập phức hợp tăng sức mạnh tổng thể.', cal: 500 },
    { id: '6', name: 'Burpees', muscle: 'Toàn thân', level: 'Khó', desc: 'Bài tập Cardio đốt calo cực mạnh.', cal: 600 },
  ];

  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('Tất cả');

  // SỬA LỖI TÌM KIẾM: Sử dụng .toLowerCase() để không phân biệt hoa thường
  const filtered = exercises.filter(ex => 
    ex.name.toLowerCase().includes(search.toLowerCase()) && 
    (filterLevel === 'Tất cả' || ex.level === filterLevel)
  );

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 20 }}>
        <Input.Search 
          placeholder="Tìm bài tập (ví dụ: squat, push...)" 
          style={{ width: 300 }} 
          onChange={e => setSearch(e.target.value)} 
          allowClear
        />
        <Select 
          defaultValue="Tất cả" 
          style={{ width: 150 }} 
          onChange={setFilterLevel}
          options={[
            { value: 'Tất cả', label: 'Mọi độ khó' },
            { value: 'Dễ', label: 'Dễ' },
            { value: 'Trung bình', label: 'Trung bình' },
            { value: 'Khó', label: 'Khó' },
          ]}
        />
      </Space>

      <Row gutter={[16, 16]}>
        {filtered.length > 0 ? filtered.map(ex => (
          <Col span={8} key={ex.id}>
            <Card 
              hoverable 
              title={ex.name} 
              extra={<Tag color={ex.level === 'Khó' ? 'red' : ex.level === 'Dễ' ? 'green' : 'orange'}>{ex.level}</Tag>}
            >
              <p><b>Nhóm cơ:</b> {ex.muscle}</p>
              <p style={{ height: 40 }}>{ex.desc}</p>
              <Tag color="cyan">{ex.cal} kcal/giờ</Tag>
            </Card>
          </Col>
        )) : <Col span={24}><Empty description="Không tìm thấy bài tập nào" /></Col>}
      </Row>
    </div>
  );
};

export default ExerciseLibrary;