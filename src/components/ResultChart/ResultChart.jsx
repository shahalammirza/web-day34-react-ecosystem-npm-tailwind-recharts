import React from 'react';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
const students = [
  {
    id: 1,
    name: "Rahim",
    physics: 85,
    chemistry: 78,
    math: 90
  },
  {
    id: 2,
    name: "Karim",
    physics: 75,
    chemistry: 82,
    math: 88
  },
  {
    id: 3,
    name: "Ayesha",
    physics: 92,
    chemistry: 89,
    math: 95
  },
  {
    id: 4,
    name: "Sadia",
    physics: 80,
    chemistry: 85,
    math: 87
  },
  {
    id: 5,
    name: "Hasan",
    physics: 70,
    chemistry: 74,
    math: 78
  }
];

const ResultChart = () => {
    return (
        <div>
            <LineChart width={700} height={500} data={students}>
                <CartesianGrid strokeDasharray={"3 3"}></CartesianGrid>
                <Line dataKey='physics'></Line>
                <XAxis dataKey={'name'}></XAxis>
                <Tooltip></Tooltip>
                <YAxis></YAxis>
            </LineChart>
        </div>
    );
};

export default ResultChart;