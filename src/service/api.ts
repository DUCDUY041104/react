import axios from "axios";

type BasicQuery = {
  page: number;
  limit: number;
};

const BASE_URL = "https://67237c71493fac3cf24b0d97.mockapi.io";

// ======================= USER API =======================

export async function fetchGetUser(query?: BasicQuery) {
  try {
    const url = query
      ? `${BASE_URL}/user?page=${query.page}&limit=${query.limit}`
      : `${BASE_URL}/user`;

    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể lấy dữ liệu user:", err);
    return [];
  }
}

export async function fetchAddUser(data: any) {
  try {
    const res = await axios.post(`${BASE_URL}/user`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể thêm user:", err);
    throw err;
  }
}

export async function fetchUpdateUser(id: string, data: any) {
  try {
    const res = await axios.put(`${BASE_URL}/user/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể cập nhật user:", err);
    throw err;
  }
}

export async function fetchDeleteUser(id: string) {
  try {
    const res = await axios.delete(`${BASE_URL}/user/${id}`);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể xóa user:", err);
    throw err;
  }
}

// ======================= VEHICLE API =======================

export async function fetchGetVehicle(query?: BasicQuery) {
  try {
    const url = query
      ? `${BASE_URL}/vehicles?page=${query.page}&limit=${query.limit}`
      : `${BASE_URL}/vehicles`;

    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể lấy dữ liệu vehicle:", err);
    return [];
  }
}

export async function fetchAddVehicle(data: any) {
  try {
    const res = await axios.post(`${BASE_URL}/vehicles`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể thêm vehicle:", err);
    throw err;
  }
}

export async function fetchUpdateVehicle(id: string, data: any) {
  try {
    const res = await axios.put(`${BASE_URL}/vehicles/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể cập nhật vehicle:", err);
    throw err;
  }
}

export async function fetchDeleteVehicle(id: string) {
  try {
    const res = await axios.delete(`${BASE_URL}/vehicles/${id}`);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể xóa vehicle:", err);
    throw err;
  }
}

// ======================= RENTAL API =======================

export async function fetchGetRentals(query?: BasicQuery) {
  try {
    const url = query
      ? `${BASE_URL}/rentals?page=${query.page}&limit=${query.limit}`
      : `${BASE_URL}/rentals`;

    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể lấy dữ liệu rentals:", err);
    return [];
  }
}

export async function fetchAddRental(data: any) {
  try {
    const res = await axios.post(`${BASE_URL}/rentals`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể thêm rentals:", err);
    throw err;
  }
}

export async function fetchUpdateRental(id: string, data: any) {
  try {
    const res = await axios.put(`${BASE_URL}/rentals/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể cập nhật rentals:", err);
    throw err;
  }
}

export async function fetchDeleteRental(id: string) {
  try {
    const res = await axios.delete(`${BASE_URL}/rentals/${id}`);
    return res.data;
  } catch (err) {
    console.error("❌ Không thể xóa rentals:", err);
    throw err;
  }
}
export const fetchGetBooks = async (query?: BasicQuery) => {
  const res = await fetch(`https://your-api.com/books${query ? `?page=${query.page}&limit=${query.limit}` : ""}`);
  return res.json();
};

export const fetchAddBook = async (data: any) => {
  const res = await fetch(`https://your-api.com/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const fetchUpdateBook = async (id: string, data: any) => {
  const res = await fetch(`https://your-api.com/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const fetchDeleteBook = async (id: string) => {
  await fetch(`https://your-api.com/books/${id}`, { method: "DELETE" });
};
