import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", vehicles: 40, rentals: 24, completed: 20 },
  { month: "Feb", vehicles: 30, rentals: 13, completed: 12 },
  { month: "Mar", vehicles: 20, rentals: 98, completed: 85 },
  { month: "Apr", vehicles: 27, rentals: 39, completed: 35 },
  { month: "May", vehicles: 18, rentals: 48, completed: 42 },
  { month: "Jun", vehicles: 23, rentals: 38, completed: 33 },
  { month: "Jul", vehicles: 34, rentals: 43, completed: 38 },
  { month: "Aug", vehicles: 42, rentals: 50, completed: 45 },
  { month: "Sep", vehicles: 38, rentals: 45, completed: 40 },
  { month: "Oct", vehicles: 45, rentals: 55, completed: 50 },
  { month: "Nov", vehicles: 52, rentals: 60, completed: 55 },
  { month: "Dec", vehicles: 58, rentals: 65, completed: 60 },
];

export default function VehicleChart() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Vehicle & Rental Activity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="vehicles" fill="#f59e0b" name="Total Vehicles" />
          <Bar dataKey="rentals" fill="#8b5cf6" name="Rental Requests" />
          <Bar dataKey="completed" fill="#10b981" name="Completed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
