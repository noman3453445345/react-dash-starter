import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 4200, expenses: 2800 },
  { month: 'Feb', revenue: 3800, expenses: 2600 },
  { month: 'Mar', revenue: 5100, expenses: 3200 },
  { month: 'Apr', revenue: 4600, expenses: 2900 },
  { month: 'May', revenue: 5400, expenses: 3100 },
  { month: 'Jun', revenue: 6200, expenses: 3400 },
  { month: 'Jul', revenue: 5800, expenses: 3300 },
  { month: 'Aug', revenue: 6800, expenses: 3600 },
  { month: 'Sep', revenue: 7200, expenses: 3800 },
  { month: 'Oct', revenue: 6900, expenses: 3500 },
  { month: 'Nov', revenue: 7800, expenses: 3900 },
  { month: 'Dec', revenue: 8200, expenses: 4100 },
];

const userSourceData = [
  { source: 'Organic', users: 1240 },
  { source: 'Social', users: 860 },
  { source: 'Referral', users: 540 },
  { source: 'Direct', users: 420 },
  { source: 'Email', users: 380 },
];

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #e0e0e0',
  borderRadius: '8px',
  padding: '8px 12px',
  fontSize: '0.85rem',
};

function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={revenueData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: '#999' }}
          axisLine={{ stroke: '#e0e0e0' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#999' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(val) => `$${val / 1000}k`}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend
          wrapperStyle={{ fontSize: '0.85rem', paddingTop: '12px' }}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#6c5ce7"
          strokeWidth={2.5}
          dot={{ r: 3, fill: '#6c5ce7' }}
          activeDot={{ r: 5 }}
          name="Revenue"
        />
        <Line
          type="monotone"
          dataKey="expenses"
          stroke="#fdcb6e"
          strokeWidth={2}
          dot={{ r: 3, fill: '#fdcb6e' }}
          activeDot={{ r: 5 }}
          name="Expenses"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function UserSourceChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={userSourceData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="source"
          tick={{ fontSize: 12, fill: '#999' }}
          axisLine={{ stroke: '#e0e0e0' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#999' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar
          dataKey="users"
          fill="#6c5ce7"
          radius={[6, 6, 0, 0]}
          barSize={36}
          name="Users"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export { RevenueChart, UserSourceChart };
