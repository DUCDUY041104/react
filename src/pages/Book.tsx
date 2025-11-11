import { useEffect, useState } from "react";
import { Pencil, Plus, Search, X, Trash2 } from "lucide-react";
import Pagination from "../components/Pagination";
import {
  fetchGetBooks,
  fetchAddBook,
  fetchUpdateBook,
  fetchDeleteBook,
} from "../service/api";

type Book = {
  id?: string;
  tenSach?: string;
  tacGia?: string;
  theLoai?: string;
  nhaXuatBan?: string;
};

export default function BookPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages] = useState(18);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<Book>({
    tenSach: "",
    tacGia: "",
    theLoai: "",
    nhaXuatBan: "",
  });

  const ITEMS_PER_PAGE = 5; // ✅ số lượng sách mỗi trang

  useEffect(() => {
    loadBooks();
  }, [page]);

  const loadBooks = async () => {
    const query = { limit: ITEMS_PER_PAGE, page };
    const data = await fetchGetBooks(query);
    console.log("📘 Dữ liệu nhận được:", data);
    setBooks(data || []);
    setSelectedIds([]);
  };

  const filtered = books.filter(
    (b) =>
      b.tenSach?.toLowerCase().includes(search.toLowerCase()) ||
      b.tacGia?.toLowerCase().includes(search.toLowerCase()) ||
      b.theLoai?.toLowerCase().includes(search.toLowerCase()) ||
      b.nhaXuatBan?.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    setEditingBook(null);
    setFormData({ tenSach: "", tacGia: "", theLoai: "", nhaXuatBan: "" });
    setShowForm(true);
  };

  const handleEdit = (b: Book) => {
    setEditingBook(b);
    setFormData(b);
    setShowForm(true);
  };

  const handleDeleteMultiple = async () => {
    if (selectedIds.length === 0) {
      alert("Vui lòng chọn ít nhất một sách để xóa!");
      return;
    }

    if (window.confirm(`Bạn có chắc muốn xóa ${selectedIds.length} sách đã chọn không?`)) {
      for (const id of selectedIds) {
        await fetchDeleteBook(id);
      }
      await loadBooks();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.tenSach || !formData.tacGia) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (editingBook?.id) {
      await fetchUpdateBook(editingBook.id, formData);
    } else {
      await fetchAddBook(formData);
    }

    setShowForm(false);
    setEditingBook(null);
    loadBooks();
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((b) => b.id!));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Books</h1>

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
            Add Book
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
          placeholder="Tìm kiếm theo tên sách, tác giả, thể loại, nhà xuất bản..."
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
                  checked={selectedIds.length === filtered.length && filtered.length > 0}
                  onChange={toggleSelectAll}
                />
              </th>
              <th className="p-3">ID</th>
              <th className="p-3">Tên sách</th>
              <th className="p-3">Tác giả</th>
              <th className="p-3">Thể loại</th>
              <th className="p-3">Nhà xuất bản</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((b, index) => (
                <tr key={b.id} className="border-t hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(b.id!)}
                      onChange={() => toggleSelect(b.id!)}
                    />
                  </td>

                  {/* ✅ Hiển thị số thứ tự liên tục giữa các trang */}
                  <td className="p-3">{(page - 1) * ITEMS_PER_PAGE + index + 1}</td>

                  <td className="p-3 font-medium text-gray-800">{b.tenSach}</td>
                  <td className="p-3">{b.tacGia}</td>
                  <td className="p-3">{b.theLoai}</td>
                  <td className="p-3">{b.nhaXuatBan}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleEdit(b)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-500">
                  Không có dữ liệu sách
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {/* Popup thêm/sửa */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg relative">
            <button
              onClick={closeForm}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              {editingBook ? "Cập nhật sách" : "Thêm sách mới"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              {["tenSach", "tacGia", "theLoai", "nhaXuatBan"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={
                    field === "tenSach"
                      ? "Tên sách"
                      : field === "tacGia"
                      ? "Tác giả"
                      : field === "theLoai"
                      ? "Thể loại"
                      : "Nhà xuất bản"
                  }
                  value={(formData as any)[field] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  className="border rounded-lg w-full p-2 focus:ring-2 focus:ring-indigo-500"
                  required
                />
              ))}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {editingBook ? "Lưu thay đổi" : "Thêm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
