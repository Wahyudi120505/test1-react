import api from "./api";
import type { ApiResponse, PageResponse, ProductRequest, ProductResponse } from "../types";

const toformData = (productData: ProductRequest) => {
    const formData = new FormData();
    formData.append("nama", productData.nama);
    formData.append("harga", String(productData.harga));
    formData.append("stok", String(productData.stok));
    formData.append("keterangan", productData.keterangan || "");
    formData.append("kategori", productData.kategori);
    if (productData.imagefile) {
        formData.append("Product Image", productData.imagefile);
    }
    return formData;
};

export const ProductService = {
    listProducts: async ({ page, size }: { page: number; size: number }) => {
        const res = await api.get<ApiResponse<PageResponse<ProductResponse>>>(
            "/produk/get-all-produks",
            { params: { page, size } },
        );
        return res.data;
    },
    createProduct: async (productData: ProductRequest) => {

        const res = await api.post<ApiResponse<null>>(
            "/produk/create",
            toformData(productData),
        );
        return res.data;
    },
    editProduct: async (id: number, productData: ProductRequest) => {
        const res = await api.put<ApiResponse<null>>(
            `/produk/update/${id}`,
            toformData(productData),
        );
        return res.data;
    },
    deleteProduct: async (id: number) => {
        const res = await api.delete<ApiResponse<null>>(`/produk/delete/${id}`);
        return res.data;
    },
}