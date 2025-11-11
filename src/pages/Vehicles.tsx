import { useEffect, useState, useCallback } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import Pagination from "../components/Pagination";
import {
  fetchGetVehicle,
  fetchAddVehicle,
  fetchUpdateVehicle,
  fetchDeleteVehicle,
} from "../service/api";

type Vehicle = {
  id?: string;
  bienso?: string;
  hangxe?: string;
  mausac?: string;
  tenchuxe?: string;
};

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages] = useState(18);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [formData, setFormData] = useState<Vehicle>({
    bienso: "",
    hangxe: "",
    mausac: "",
    tenchuxe: "",
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const ITEMS_PER_PAGE = 5; // ✅ số lượng xe mỗi trang

  const loadVehicles = useCallback(async () => {
    try {
      if (search.trim() !== "") {
        const all = await fetchGetVehicle();
        setVehicles(all || []);
      } else {
        const query = { limit: ITEMS_PER_PAGE, page };
        const data = await fetchGetVehicle(query);
        setVehicles(data || []);
      }
      setSelectedIds([]);
    } catch (err) {
      console.error("❌ Lỗi khi tải dữ liệu xe:", err);
    }
  }, [search, page]);

  useEffect(() => {
    loadVehicles();
  }, [loadVehicles]);

  const filtered = [...vehicles]
    .map((v) => {
      const s = search.toLowerCase();
      const matched =
        v.bienso?.toLowerCase().includes(s) ||
        v.hangxe?.toLowerCase().includes(s) ||
        v.mausac?.toLowerCase().includes(s) ||
        v.tenchuxe?.toLowerCase().includes(s);
      return { ...v, priority: matched ? 1 : 0 };
    })
    .filter((v) => (search ? v.priority === 1 : true))
    .sort((a, b) => b.priority - a.priority);

  // ===== CRUD =====
  const handleAdd = () => {
    setEditingVehicle(null);
    setFormData({ bienso: "", hangxe: "", mausac: "", tenchuxe: "" });
    setShowForm(true);
  };

  const handleEdit = (v: Vehicle) => {
    setEditingVehicle(v);
    setFormData(v);
    setShowForm(true);
  };

  const handleDeleteMultiple = async () => {
    if (selectedIds.length === 0) {
      alert("Vui lòng chọn ít nhất một xe để xóa!");
      return;
    }
    if (window.confirm(`Bạn có chắc muốn xóa ${selectedIds.length} xe không?`)) {
      for (const id of selectedIds) {
        await fetchDeleteVehicle(id);
      }
      loadVehicles();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bienso || !formData.hangxe) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (editingVehicle?.id) {
      await fetchUpdateVehicle(editingVehicle.id, formData);
    } else {
      await fetchAddVehicle(formData);
    }

    setShowForm(false);
    setEditingVehicle(null);
    loadVehicles();
  };

  // ===== Checkbox =====
  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filtered.map((v) => v.id!).filter(Boolean));
    } else {
      setSelectedIds([]);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // ===== Render =====
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Vehicles</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDeleteMultiple}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            <Trash2 size={16} />
            Delete Selected
          </button>

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            <Plus size={16} />
            Add Vehicle
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm theo biển số, hãng xe, màu sắc, chủ xe..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-700 font-semibold">
            <tr>
              <th className="p-3 w-10">
                <input
                  type="checkbox"
                  onChange={(e) => toggleSelectAll(e.target.checked)}
                  checked={
                    selectedIds.length === filtered.length && filtered.length > 0
                  }
                />
              </th>
              <th className="p-3">STT</th>
              <th className="p-3">Biển số</th>
              <th className="p-3">Hãng xe</th>
              <th className="p-3">Màu sắc</th>
              <th className="p-3">Tên chủ xe</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((v, index) => (
                <tr
                  key={v.id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(v.id!)}
                      onChange={() => toggleSelect(v.id!)}
                    />
                  </td>

                  {/* ✅ Đổi ID -> STT (liên tục giữa các trang) */}
                  <td className="p-3">{(page - 1) * ITEMS_PER_PAGE + index + 1}</td>

                  <td className="p-3 font-medium text-gray-800">{v.bienso}</td>
                  <td className="p-3">{v.hangxe}</td>
                  <td className="p-3">{v.mausac}</td>
                  <td className="p-3">{v.tenchuxe}</td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(v)}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-500">
                  Không có dữ liệu xe
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Phân trang (ẩn khi tìm kiếm) */}
      {!search && (
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      )}

      {/* Form thêm/sửa */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setShowForm(false)}
          />
          <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl z-10 animate-fadeIn">
            <h2 className="text-xl font-semibold mb-4">
              {editingVehicle ? "Cập nhật xe" : "Thêm xe mới"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              {["bienso", "hangxe", "mausac", "tenchuxe"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={
                    field === "bienso"
                      ? "Biển số"
                      : field === "hangxe"
                      ? "Hãng xe"
                      : field === "mausac"
                      ? "Màu sắc"
                      : "Tên chủ xe"
                  }
                  value={(formData as Record<string, string>)[field] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  className="border rounded-lg w-full p-2"
                  required
                />
              ))}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {editingVehicle ? "Lưu thay đổi" : "Thêm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
