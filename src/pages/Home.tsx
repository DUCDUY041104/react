import { useEffect, useState } from "react";
import StatsCard from "../components/StatsCard";

import {
  fetchGetUser,
  fetchGetVehicle,
  fetchGetRentals,
} from "../service/api";

export default function Home() {
  const [usersCount, setUsersCount] = useState(0);
  const [vehiclesCount, setVehiclesCount] = useState(0);
  const [activeRentals, setActiveRentals] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Gọi API song song để tăng tốc độ tải
      const [users, vehicles, rentals] = await Promise.all([
        fetchGetUser({ page: 1, limit: 1000 }),
        fetchGetVehicle({ page: 1, limit: 1000 }),
        fetchGetRentals({ page: 1, limit: 1000 }),
      ]);

      // Đếm số lượng
      setUsersCount(users.length || 0);
      setVehiclesCount(vehicles.length || 0);

      // Đếm số rental đang hoạt động
      const active = rentals.filter((r: any) => r.status === "active").length;
      setActiveRentals(active);

      // Tính tổng doanh thu
      const total = rentals.reduce(
        (sum: number, r: any) => sum + (Number(r.price) || 0),
        0
      );
      setTotalRevenue(total);
    } catch (err) {
      console.error("❌ Lỗi khi tải dữ liệu Dashboard:", err);
    }
  };

  return (
    <div className="p-4 min-h-screen">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Vehicles" value={vehiclesCount} />
        <StatsCard title="Total Users" value={usersCount} />
        <StatsCard title="Active Rentals" value={activeRentals} />
        <StatsCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
        />
      </div>
    </div>
  );
}
