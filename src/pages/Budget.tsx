import React from "react";
import { Progress, Alert } from "antd";
// ✅ Import mock data
import budget from "../../mock/budget.json";


const total = budget.food + budget.transport + budget.hotel;
const limit = 6000000;

const Budget: React.FC = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>Quản lý ngân sách</h1>
      <p>Ăn uống: {budget.food} VND</p>
      <Progress percent={(budget.food / total) * 100} />
      <p>Di chuyển: {budget.transport} VND</p>
      <Progress percent={(budget.transport / total) * 100} />
      <p>Lưu trú: {budget.hotel} VND</p>
      <Progress percent={(budget.hotel / total) * 100} />

      <h3>Tổng: {total} VND</h3>
      {total > limit && (
        <Alert message="Cảnh báo: Vượt ngân sách!" type="error" showIcon />
      )}
    </div>
  );
};

export default Budget;
