export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PageResponse<T> {
  page: number;
  size: number;
  totalItem: number;
  items: T[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  email: string;
  name: string;
}

export interface ProductResponse {
  id: number
  nama: string;
  harga: number;
  stok: number;
  kategori: string;
  keterangan: string;
  status: string;
  image?: string;
}

export interface ProductRequest {
  nama: string;
  harga: number;
  stok: number;
  keterangan: string;
  kategori: string;
  imagefile?: File;
}

