import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { STATUS_COLORS } from '@/constants';

const axis = { tick: { fontSize: 12, fill: '#5F6C83' }, tickLine: false, axisLine: false };
const grid = <CartesianGrid stroke="#E6EAF2" vertical={false} />;
const shortDay = (day) => new Date(`${day}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

export const StatusChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <PieChart>
      <Pie data={data} dataKey="total" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={2}>
        {data.map((row) => <Cell key={row.name} fill={STATUS_COLORS[row.name]} />)}
      </Pie>
      <Tooltip />
      <Legend iconType="circle" formatter={(name, entry) => <span className="text-ink">{name} ({entry.payload.total})</span>} />
    </PieChart>
  </ResponsiveContainer>
);

export const CategoryChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <BarChart data={data} margin={{ left: -20 }}>
      {grid}
      <XAxis dataKey="name" {...axis} interval={0} angle={-30} textAnchor="end" height={60} />
      <YAxis allowDecimals={false} {...axis} />
      <Tooltip cursor={{ fill: '#F1F4F9' }} />
      <Bar dataKey="total" name="Complaints" fill="#2878E5" radius={[4, 4, 0, 0]} maxBarSize={36} />
    </BarChart>
  </ResponsiveContainer>
);

export const DepartmentChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={Math.max(260, data.length * 36)}>
    <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
      <XAxis type="number" allowDecimals={false} {...axis} />
      <YAxis type="category" dataKey="name" width={130} {...axis} />
      <Tooltip cursor={{ fill: '#F1F4F9' }} />
      <Bar dataKey="total" name="Complaints" fill="#172B45" radius={[0, 4, 4, 0]} maxBarSize={20} />
    </BarChart>
  </ResponsiveContainer>
);

export const TrendChart = ({ data, dataKey, name, color }) => (
  <ResponsiveContainer width="100%" height={220}>
    <AreaChart data={data} margin={{ left: -20, right: 8 }}>
      {grid}
      <XAxis dataKey="day" tickFormatter={shortDay} minTickGap={28} {...axis} />
      <YAxis allowDecimals={false} {...axis} />
      <Tooltip labelFormatter={shortDay} />
      <Area type="monotone" dataKey={dataKey} name={name} stroke={color} fill={color} fillOpacity={0.12} strokeWidth={2} />
    </AreaChart>
  </ResponsiveContainer>
);
