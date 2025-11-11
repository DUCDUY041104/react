import { useEffect, useState, useCallback } from "react"
import { Plus, Search, Pencil, Trash2 } from "lucide-react"
import Pagination from "../components/Pagination"
import {
  fetchGetUser,
  fetchAddUser,
  fetchUpdateUser,
  fetchDeleteUser,
} from "../service/api"

type User = {
  id?: string
  name?: string
  username?: string
  createdAt?: string
  avatar?: string
  isFlag?: boolean
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [page, setPage] = useState(1)
  const [totalPages] = useState(18)
  const [search, setSearch] = useState("")

  // Quản lý form
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [formData, setFormData] = useState<User>({
    name: "",
    username: "",
    avatar: "",
    isFlag: true,
  })

  // Quản lý checkbox
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const loadUsers = useCallback(async () => {
    try {
      if (search.trim() !== "") {
        const allUsers = await fetchGetUser()
        setUsers(allUsers || [])
      } else {
        const query = { limit: 5, page }
        const data = await fetchGetUser(query)
        setUsers(data || [])
      }
      setSelectedIds([]) // reset khi load lại
    } catch (error) {
      console.error("❌ Lỗi load user:", error)
    }
  }, [search, page])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  const filtered = [...users]
    .map((u) => {
      const s = search.toLowerCase()
      const matched =
        u.name?.toLowerCase().includes(s) ||
        u.username?.toLowerCase().includes(s)
      return { ...u, priority: matched ? 1 : 0 }
    })
    .filter((u) => (search ? u.priority === 1 : true))
    .sort((a, b) => b.priority - a.priority)

  // ===== CRUD =====
  const handleAdd = () => {
    setEditingUser(null)
    setFormData({
      name: "",
      username: "",
      avatar: "",
      isFlag: true,
    })
    setShowForm(true)
  }

  const handleEdit = (u: User) => {
    setEditingUser(u)
    setFormData(u)
    setShowForm(true)
  }

  // ✅ Xóa nhiều user
  const handleDeleteMultiple = async () => {
    if (selectedIds.length === 0) {
      alert("Vui lòng chọn ít nhất một người dùng để xóa.")
      return
    }
    if (window.confirm(`Bạn có chắc muốn xóa ${selectedIds.length} người dùng?`)) {
      for (const id of selectedIds) {
        await fetchDeleteUser(id)
      }
      loadUsers()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editingUser?.id) {
      await fetchUpdateUser(editingUser.id, formData)
    } else {
      await fetchAddUser(formData)
    }
    setShowForm(false)
    setEditingUser(null)
    loadUsers()
  }

  // ===== Checkbox =====
  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filtered.map((u) => u.id!).filter(Boolean))
    } else {
      setSelectedIds([])
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  // ===== Render =====
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Users</h1>

        <div className="flex items-center gap-3">
          {/* ✅ Nút xóa nhiều */}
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
            Add User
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
          placeholder="Tìm kiếm theo tên hoặc username..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-700 font-semibold">
            <tr>
              <th className="p-3">
                <input
                  type="checkbox"
                  onChange={(e) => toggleSelectAll(e.target.checked)}
                  checked={
                    selectedIds.length === filtered.length && filtered.length > 0
                  }
                />
              </th>
              <th className="p-3">STT</th>
              <th className="p-3">Tên</th>
              <th className="p-3">Username</th>
              <th className="p-3">Ngày tạo</th>
              <th className="p-3">Trạng thái</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          {/* ✅ Hiển thị STT tự động */}
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((u, index) => (
                <tr key={u.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(u.id!)}
                      onChange={() => toggleSelect(u.id!)}
                    />
                  </td>

                  {/* ✅ Số thứ tự tự tăng, liên tục giữa các trang */}
                  <td className="p-3 font-medium text-gray-700">
                    {(page - 1) * 5 + index + 1}
                  </td>

                  <td className="p-3 flex items-center gap-2">
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-8 h-8 rounded-full object-cover border"
                    />
                    <span className="font-medium text-gray-800">{u.name}</span>
                  </td>

                  <td className="p-3">{u.username}</td>
                  <td className="p-3">
                    {u.createdAt
                      ? new Date(u.createdAt).toLocaleDateString()
                      : "--"}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        u.isFlag
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {u.isFlag ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(u)}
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
                  Không có dữ liệu người dùng
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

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
              {editingUser ? "Cập nhật người dùng" : "Thêm người dùng mới"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Tên"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border rounded-lg w-full p-2"
                required
              />
              <input
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="border rounded-lg w-full p-2"
                required
              />
              <input
                type="text"
                placeholder="Avatar URL"
                value={formData.avatar}
                onChange={(e) =>
                  setFormData({ ...formData, avatar: e.target.value })
                }
                className="border rounded-lg w-full p-2"
              />

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={formData.isFlag}
                  onChange={(e) =>
                    setFormData({ ...formData, isFlag: e.target.checked })
                  }
                />
                Active
              </label>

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
                  {editingUser ? "Lưu" : "Thêm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
