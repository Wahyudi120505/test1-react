import Modal from "../Modal";
import ProductForm from "./ProductForm";
import type { ProductRequest, ProductResponse } from "../../types";

interface EditProductModalProps {
  product: ProductResponse | null;
  onClose: () => void;
  onSubmit: (id: number, data: ProductRequest) => void | Promise<void>;
}

const EditProductModal = ({ product, onClose, onSubmit }: EditProductModalProps) => {
  return (
    <Modal isOpen={product !== null} title="Edit Produk" onClose={onClose}>
      {product && (
        <ProductForm
          key={product.id}
          initialData={{
            nama: product.nama,
            harga: product.harga,
            stok: product.stok,
            keterangan: product.keterangan,
            kategori: product.kategori,
          }}
          initialImageUrl={product.image ? `data:image/png;base64,${product.image}` : undefined}
          submitLabel="Simpan Perubahan"
          onSubmit={(data) => onSubmit(product.id, data)}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
};

export default EditProductModal;
