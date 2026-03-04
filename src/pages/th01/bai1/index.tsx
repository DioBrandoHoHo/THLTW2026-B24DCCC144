import { useState } from 'react';
import { Card, InputNumber, Button, Typography, Space, message } from 'antd';

const { Title, Text } = Typography;

export default function Bai1() {
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1,
  );
  const [guess, setGuess] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(10);
  const [result, setResult] = useState<string>('');

  const handleGuess = () => {
    if (guess === null) {
      message.warning('Vui lòng nhập số!');
      return;
    }

    if (attempts <= 0) return;

    if (guess === randomNumber) {
      setResult('🎉 Chúc mừng! Bạn đã đoán đúng!');
      message.success('Bạn đã chiến thắng!');
    } else if (guess < randomNumber) {
      setResult('⬆ Bạn đoán quá thấp!');
    } else {
      setResult('⬇ Bạn đoán quá cao!');
    }

    setAttempts(attempts - 1);

    if (attempts - 1 === 0 && guess !== randomNumber) {
      setResult(`❌ Bạn đã hết lượt! Số đúng là ${randomNumber}`);
    }
  };

  const handleReset = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(10);
    setResult('');
    setGuess(null);
  };

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f0f2f5',
      }}
    >
      <Card
        style={{
          width: 420,
          textAlign: 'center',
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={3}> Trò chơi đoán số</Title>

          <Text>
            Hệ thống đã tạo một số từ <b>1 đến 100</b>
          </Text>

          <Text strong>Số lượt còn lại: {attempts}</Text>

          <InputNumber
            style={{ width: '100%' }}
            min={1}
            max={100}
            placeholder="Nhập số bạn đoán..."
            value={guess ?? undefined}
            onChange={(value) => setGuess(value)}
          />

          <Button
            type="primary"
            size="large"
            block
            onClick={handleGuess}
            disabled={attempts === 0 || result.includes('Chúc mừng')}
          >
            Đoán
          </Button>

          {result && (
            <Text
              style={{
                fontSize: 16,
                color: result.includes('Chúc mừng')
                  ? 'green'
                  : result.includes('hết lượt')
                  ? 'red'
                  : '#fa8c16',
              }}
            >
              {result}
            </Text>
          )}

          <Button onClick={handleReset} block>
             Chơi lại
          </Button>
        </Space>
      </Card>
    </div>
  );
}