import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: "Jan", balance: 4000 },
  { month: "Feb", balance: 3000 },
  { month: "Mar", balance: 5000 },
  { month: "Apr", balance: 2780 },
  { month: "May", balance: 1890 },
  { month: "Jun", balance: 2390 },
  { month: "Jul", balance: 3490 },
  { month: "Aug", balance: 4000 },
  { month: "Sep", balance: 3200 },
  { month: "Oct", balance: 2800 },
  { month: "Nov", balance: 4500 },
  { month: "Dec", balance: 5000 }
];

const WalletChart = () => {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid stroke="#1f2a2a" strokeDasharray="3 3" vertical={false} />
        <XAxis 
          dataKey="month" 
          stroke="#9ca3af" 
          axisLine={false} 
          tickLine={false}
          tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }}
        />
        <YAxis 
          stroke="#9ca3af" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#9ca3af', fontSize: 12 }}
          tickMargin={10}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: '#121717',
            border: '1px solid #1f2a2a',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '14px'
          }}
          labelStyle={{ color: '#ffffff', fontWeight: 600 }}
          formatter={(value) => [`$${value.toLocaleString()}`, 'Balance']}
        />
        <Bar 
          dataKey="balance" 
          fill="#22c55e" 
          radius={[6, 6, 0, 0]}
          barSize={28}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default WalletChart;

