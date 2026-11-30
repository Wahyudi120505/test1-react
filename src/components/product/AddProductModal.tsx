import Modal from "../Modal";
import ProductForm from "./ProductForm";
import type { ProductRequest } from "../../types";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductRequest) => void | Promise<void>;
}

const AddProductModal = ({ isOpen, onClose, onSubmit }: AddProductModalProps) => {
  return (
    <Modal isOpen={isOpen} title="Tambah Produk" onClose={onClose}>
      <ProductForm submitLabel="Simpan" requireImage onSubmit={onSubmit} onCancel={onClose} />
    </Modal>
  );
};

export default AddProductModal;
