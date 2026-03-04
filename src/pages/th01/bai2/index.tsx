import { useEffect, useState } from 'react';
import {
  Card,
  Button,
  Input,
  List,
  Modal,
  Form,
  Select,
  DatePicker,
  InputNumber,
  Tag,
  Progress,
  Row,
  Col,
  message,
} from 'antd';
import dayjs from 'dayjs';

interface Subject {
  id: number;
  name: string;
}

interface StudySession {
  id: number;
  subjectId: number;
  date: string;
  duration: number;
  content: string;
  note: string;
}

interface Goal {
  subjectId: number;
  targetHours: number;
}

export default function Bai2() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // ================= LOAD LOCALSTORAGE =================
  useEffect(() => {
    setSubjects(JSON.parse(localStorage.getItem('subjects') || '[]'));
    setSessions(JSON.parse(localStorage.getItem('sessions') || '[]'));
    setGoals(JSON.parse(localStorage.getItem('goals') || '[]'));
  }, []);

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  // ================= SUBJECT =================
  const addSubject = (name: string) => {
    if (!name) return;
    setSubjects([...subjects, { id: Date.now(), name }]);
    message.success('Thêm môn học thành công!');
  };

  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter((s) => s.id !== id));
    setSessions(sessions.filter((s) => s.subjectId !== id));
  };

  // ================= SESSION =================
  const handleAddSession = (values: any) => {
    const newSession: StudySession = {
      id: Date.now(),
      subjectId: values.subjectId,
      date: dayjs(values.date).format(),
      duration: values.duration,
      content: values.content,
      note: values.note,
    };

    setSessions([...sessions, newSession]);
    setIsModalOpen(false);
    form.resetFields();
    message.success('Thêm lịch học thành công!');
  };

  const deleteSession = (id: number) => {
    setSessions(sessions.filter((s) => s.id !== id));
  };

  // ================= GOAL =================
  const setGoal = (subjectId: number, hours: number) => {
    const other = goals.filter((g) => g.subjectId !== subjectId);
    setGoals([...other, { subjectId, targetHours: hours }]);
  };

  const getTotalHours = (subjectId: number) => {
    return sessions
      .filter((s) => s.subjectId === subjectId)
      .reduce((sum, s) => sum + s.duration, 0);
  };

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={16}>
        {/* SUBJECT */}
        <Col span={8}>
          <Card title="Danh mục môn học">
            <Input.Search
              placeholder="Nhập tên môn học..."
              enterButton="Thêm"
              onSearch={addSubject}
            />

            <List
              style={{ marginTop: 16 }}
              dataSource={subjects}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button
                      danger
                      type="link"
                      onClick={() => deleteSubject(item.id)}
                    >
                      Xóa
                    </Button>,
                  ]}
                >
                  {item.name}
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* SESSION */}
        <Col span={16}>
          <Card
            title="Quản lý lịch học"
            extra={
              <Button
                type="primary"
                onClick={() => setIsModalOpen(true)}
                disabled={subjects.length === 0}
              >
                Thêm lịch học
              </Button>
            }
          >
            <List
              dataSource={sessions}
              renderItem={(item) => {
                const subject = subjects.find(
                  (s) => s.id === item.subjectId,
                );

                return (
                  <List.Item
                    actions={[
                      <Button
                        danger
                        type="link"
                        onClick={() => deleteSession(item.id)}
                      >
                        Xóa
                      </Button>,
                    ]}
                  >
                    <div>
                      <b>{subject?.name}</b> -{' '}
                      {dayjs(item.date).format('DD/MM/YYYY HH:mm')}
                      <br />
                      Thời lượng: {item.duration} giờ
                      <br />
                      Nội dung: {item.content}
                      <br />
                      Ghi chú: {item.note}
                    </div>
                  </List.Item>
                );
              }}
            />
          </Card>

          {/* GOAL */}
          <Card title="Mục tiêu tháng" style={{ marginTop: 16 }}>
            {subjects.map((sub) => {
              const total = getTotalHours(sub.id);
              const goal = goals.find((g) => g.subjectId === sub.id);
              const percent = goal
                ? Math.min((total / goal.targetHours) * 100, 100)
                : 0;

              return (
                <Card
                  key={sub.id}
                  size="small"
                  style={{ marginBottom: 12 }}
                >
                  <Row justify="space-between">
                    <Col>
                      <b>{sub.name}</b>
                      <br />
                      Đã học: {total} giờ
                      <br />
                      Mục tiêu:{' '}
                      {goal ? goal.targetHours + ' giờ' : 'Chưa đặt'}
                    </Col>

                    <Col>
                      <InputNumber
                        placeholder="Giờ mục tiêu"
                        min={1}
                        onChange={(value) =>
                          setGoal(sub.id, Number(value))
                        }
                      />
                    </Col>
                  </Row>

                  {goal && (
                    <>
                      <Progress percent={percent} />
                      {total >= goal.targetHours ? (
                        <Tag color="green">Hoàn thành</Tag>
                      ) : (
                        <Tag color="red">Chưa đạt</Tag>
                      )}
                    </>
                  )}
                </Card>
              );
            })}
          </Card>
        </Col>
      </Row>

      <Modal
  title="Thêm lịch học"
  visible={isModalOpen}
  onCancel={() => setIsModalOpen(false)}
  footer={null}
>
        {subjects.length === 0 && (
          <p style={{ color: 'red' }}>
            Bạn phải thêm môn học trước khi tạo lịch học!
          </p>
        )}

        <Form layout="vertical" onFinish={handleAddSession} form={form}>
          <Form.Item
            name="subjectId"
            label="Môn học"
            rules={[{ required: true, message: 'Vui lòng chọn môn học' }]}
          >
            <Select placeholder="Chọn môn học">
              {subjects.map((s) => (
                <Select.Option key={s.id} value={s.id}>
                  {s.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="date"
            label="Ngày giờ"
            rules={[{ required: true, message: 'Vui lòng chọn ngày giờ' }]}
          >
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Thời lượng (giờ)"
            rules={[{ required: true, message: 'Nhập thời lượng' }]}
          >
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>

          <Form.Item name="content" label="Nội dung">
            <Input />
          </Form.Item>

          <Form.Item name="note" label="Ghi chú">
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Lưu
          </Button>
        </Form>
      </Modal>
    </div>
  );
}