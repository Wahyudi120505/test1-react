import { useCallback, useEffect, useState } from "react";
import { ProductService } from "../services/ProductService";
import type { ProductRequest, ProductResponse } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";
import { isAdmin } from "../utils/auth";
import AddProductModal from "../components/product/AddProductModal";
import EditProductModal from "../components/product/EditProductModal";
import ConfirmModal from "../components/ConfirmModal";

const ListProduct = () => {
  const canEdit = isAdmin();
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductResponse | null>(null);
  const [productToDelete, setProductToDelete] = useState<ProductResponse | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 4,
    totalItems: 0,
  });
  
  const totalPages = Math.max(1, Math.ceil(pagination.totalItems / pagination.size));


  const handleAddProduct = async (data: ProductRequest) => {
    setError(null);
    setLoading(true);
    try {
      const response = await ProductService.createProduct(data);
      if (!response.success) {
        throw new Error(
          response.message || "Terjadi kesalahan saat menambahkan produk.",
        );
      }
      fetchProducts();
    } catch (err) {
      setError(getErrorMessage(err, "Gagal menambahkan produk."));
    } finally {
      setLoading(false);
      setIsAddOpen(false);
    }
  };

  const handleEditProduct = async (id: number, data: ProductRequest) => {
    setError(null);
    setLoading(true);
    try {
      const response = await ProductService.editProduct(id, data);
      if (!response.success) {
        throw new Error(
          response.message || "Terjadi kesalahan saat mengedit produk.",
        );
      }
      fetchProducts();
    } catch (err) {
      setError(getErrorMessage(err, "Gagal mengedit produk."));
    } finally {
      setLoading(false);
      setSelectedProduct(null);
    }
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    setError(null);
    setLoading(true); 
    try {
      const response = await ProductService.deleteProduct(productToDelete.id);
      if (!response.success) {
        throw new Error(
          response.message || "Terjadi kesalahan saat menghapus produk.",
        );
      }
      fetchProducts();
    } catch (err) {
      setError(getErrorMessage(err, "Gagal menghapus produk."));
    } finally {
      setLoading(false);
      setProductToDelete(null);
    }
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ProductService.listProducts({page: pagination.page, size: pagination.size});
      if (response.success) {
        setProducts(response.data.items);
        setPagination((prev) => ({
          ...prev,
          totalItems: response.data.totalItem,
        }));
      } else {
        setError(
          response.message || "Terjadi kesalahan saat mengambil data produk.",
        );
      }
    } catch (err) {
      setError(getErrorMessage(err, "Gagal memuat data produk."));
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.size]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (loading) {
    return <div className="p-4 text-gray-600">Memuat data produk...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Product List</h1>
        {canEdit && (
          <button
            onClick={() => setIsAddOpen(true)}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Tambah Produk
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500">Belum ada produk.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <div
              key={product.id ?? index}
              className="bg-white rounded-lg shadow-md p-4"
            >
              {product.image && (
                <img
                  src={`data:image/png;base64,${product.image}`}
                  alt={product.nama}
                  className="w-full h-40 object-cover rounded mb-3"
                />
              )}
              <h2 className="text-lg font-semibold mb-1">{product.nama}</h2>
              <p className="text-gray-600 text-sm mb-2">{product.keterangan}</p>
              <p className="text-gray-800 font-bold mb-1">
                Rp {product.harga.toLocaleString("id-ID")}
              </p>
              <p className="text-xs text-gray-500">
                Stok: {product.stok} · {product.status}
              </p>
              {canEdit && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 rounded-md border border-blue-600 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setProductToDelete(product)}
                    className="flex-1 rounded-md border border-red-600 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {pagination.totalItems > 0 && (
        <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
          <span>
            Total {pagination.totalItems} produk · Halaman {pagination.page} dari {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
              disabled={pagination.page <= 1}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ‹ Sebelumnya
            </button>
            <button
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
              disabled={pagination.page >= totalPages}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Berikutnya ›
            </button>
          </div>
        </div>
      )}

      {canEdit && (
        <>
          <AddProductModal
            isOpen={isAddOpen}
            onClose={() => setIsAddOpen(false)}
            onSubmit={handleAddProduct}
          />
          <EditProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onSubmit={handleEditProduct}
          />
          <ConfirmModal
            isOpen={productToDelete !== null}
            title="Hapus Produk"
            message={
              <>
                Yakin ingin menghapus <span className="font-semibold">{productToDelete?.nama}</span>?
                Tindakan ini tidak bisa dibatalkan.
              </>
            }
            confirmLabel="Hapus"
            onConfirm={handleDeleteProduct}
            onClose={() => setProductToDelete(null)}
          />
        </>
      )}
    </div>
  );
};

export default ListProduct;
