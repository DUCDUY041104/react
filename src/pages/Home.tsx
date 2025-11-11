import { useEffect, useState, useCallback } from "react";
import StatsCard from "../components/StatsCard";
import VehicleChart from "../components/VehicleChart";
import BookGenreChart from "../components/BookGenreChart";
import BookPublisherChart from "../components/BookPublisherChart";
import BookAuthorChart from "../components/BookAuthorChart";
import {
  fetchGetUser,
  fetchGetVehicle,
  fetchGetRentals,
  fetchGetBooks,
} from "../service/api";

export default function Home() {
  const [usersCount, setUsersCount] = useState(0);
  const [vehiclesCount, setVehiclesCount] = useState(0);
  const [booksCount, setBooksCount] = useState(0);
  const [genreData, setGenreData] = useState<Array<{ name: string; value: number }>>([]);
  const [publisherData, setPublisherData] = useState<Array<{ name: string; count: number }>>([]);
  const [authorData, setAuthorData] = useState<Array<{ name: string; count: number }>>([]);

  const loadData = useCallback(async () => {
    try {
      const [users, vehicles, , books] = await Promise.all([
        fetchGetUser({ page: 1, limit: 1000 }),
        fetchGetVehicle({ page: 1, limit: 1000 }),
        fetchGetRentals({ page: 1, limit: 1000 }),
        fetchGetBooks({ page: 1, limit: 1000 }),
      ]);

      setUsersCount(users.length || 0);
      setVehiclesCount(vehicles.length || 0);

      // Removed: active rentals and revenue calculations
      // const active = rentals.filter((r: Rental) => r.status === "active").length;
      // setActiveRentals(active);
      // const total = rentals.reduce(...);
      // setTotalRevenue(total);

      // Book statistics
      setBooksCount(books.length || 0);

      // Genre distribution
      const genreMap: { [key: string]: number } = {};
      (books || []).forEach((book: any) => {
        const genre = book.theLoai || "Unknown";
        genreMap[genre] = (genreMap[genre] || 0) + 1;
      });
      const genres = Object.entries(genreMap).map(([name, value]) => ({
        name,
        value: value as number,
      }));
      setGenreData(genres);

      // Publisher distribution
      const publisherMap: { [key: string]: number } = {};
      (books || []).forEach((book: any) => {
        const publisher = book.nhaXuatBan || "Unknown";
        publisherMap[publisher] = (publisherMap[publisher] || 0) + 1;
      });
      const publishers = Object.entries(publisherMap)
        .map(([name, count]) => ({
          name,
          count: count as number,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
      setPublisherData(publishers);

      // Author distribution
      const authorMap: { [key: string]: number } = {};
      (books || []).forEach((book: any) => {
        const author = book.tacGia || "Unknown";
        authorMap[author] = (authorMap[author] || 0) + 1;
      });
      const authors = Object.entries(authorMap)
        .map(([name, count]) => ({
          name,
          count: count as number,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
      setAuthorData(authors);
    } catch (err) {
      console.error("❌ Lỗi khi tải dữ liệu Dashboard:", err);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-slate-500 text-sm">
            Tổng quan chỉ số hệ thống hôm nay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Tổng số xe"
            value={vehiclesCount}
            icon="🚘"
            color="from-blue-500 to-blue-600"
          />
          <StatsCard
            title="Người dùng"
            value={usersCount}
            icon="👤"
            color="from-emerald-500 to-emerald-600"
          />
          <StatsCard
            title="Tổng số sách"
            value={booksCount}
            icon="📚"
            color="from-indigo-500 to-indigo-600"
          />
        </div>

        {/* Charts Section - Vehicle & Books */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">📊 Activity Statistics</h2>
          <VehicleChart />
        </div>

        {/* Book Statistics Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">📚 Book Statistics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BookGenreChart data={genreData} />
            <BookPublisherChart data={publisherData} />
          </div>
          <div className="mt-6">
            <BookAuthorChart data={authorData} />
          </div>
        </div>
      </div>
    </div>
  );
}
