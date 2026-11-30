import { useState } from "react";
import type { ProductRequest } from "../../types";
import { getErrorMessage } from "../../utils/getErrorMessage";

const CATEGORIES: string[] = [
  "Makanan",
  "Minuman",
  "Elektronik",
  "Kecantikan",
  "Aksesoris",
  "Obat-obatan",
];

interface ProductFormProps {
  initialData?: Partial<ProductRequest>;
  initialImageUrl?: string;
  submitLabel: string;
  requireImage?: boolean; 
  onSubmit: (data: ProductRequest) => void | Promise<void>;
  onCancel: () => void;
}

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const ProductForm = ({ initialData, initialImageUrl, submitLabel, requireImage = false, onSubmit, onCancel }: ProductFormProps) => {
  const [nama, setNama] = useState(initialData?.nama ?? "");
  const [harga, setHarga] = useState(initialData?.harga?.toString() ?? "");
  const [stok, setStok] = useState(initialData?.stok?.toString() ?? "");
  const [kategori, setKategori] = useState(initialData?.kategori ?? "");
  const [keterangan, setKeterangan] = useState(initialData?.keterangan ?? "");
  const [image, setImage] = useState<File | undefined>(undefined);
  const [preview, setPreview] = useState<string | undefined>(initialImageUrl);
  const [isSubmit, setIsSubmit] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : initialImageUrl);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!kategori) return;

    setError(null);
    setIsSubmit(true);
    try {
      await onSubmit({
        nama,
        harga: Number(harga),
        stok: Number(stok),
        kategori,
        keterangan,
        imagefile: image,
      });
    } catch (err) {
      setError(getErrorMessage(err, "Gagal menyimpan produk."));
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="nama" className={labelClass}>Nama Produk</label>
        <input
          id="nama"
          type="text"
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Indomie Goreng"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="harga" className={labelClass}>Harga (Rp)</label>
          <input
            id="harga"
            type="number"
            min={0}
            required
            value={harga}
            onChange={(e) => setHarga(e.target.value.at(0) === "0" ? e.target.value.slice(0, 1) : e.target.value)}
            placeholder="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="stok" className={labelClass}>Stok</label>
          <input
            id="stok"
            type="number"
            min={0}
            required
            value={stok}
            onChange={(e) => setStok(e.target.value.at(0) === "0" ? e.target.value.slice(1) : e.target.value)}
            placeholder="0"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="kategori" className={labelClass}>Kategori</label>
        <select
          id="kategori"
          required
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>Pilih kategori</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="keterangan" className={labelClass}>Keterangan</label>
        <textarea
          id="keterangan"
          rows={3}
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
          placeholder="Deskripsi singkat produk"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="image" className={labelClass}>Gambar</label>
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mb-2 h-32 w-full rounded-md object-cover border border-gray-200"
          />
        )}
        <input
          id="image"
          type="file"
          accept="image/*"
          required={requireImage}
          onChange={handleImageChange}
          className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-gray-200"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmit}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmit ? "Menyimpan..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
