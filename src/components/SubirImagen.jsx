import { useState } from "react";
import { toast } from "react-toastify";
import { getImageSignature, eliminarImagenApi } from "../services/apiServices.js";

const SubirImagen = ({ onImageUploaded, setSubiendoImagen }) => {
  const VITE_CLOUDINARY_URL = import.meta.env.VITE_CLOUDINARY_URL;
  //guarda la url de la imagen subida y su public id para eliminarla luego
  const [imageUrl, setImageUrl] = useState("");
  const [imagePublicId, setImagePublicId] = useState("");
  const [loading, setLoading] = useState(false);

  const eliminarImagenAnterior = async (publicId) => {
    if (!publicId) return;

    try {
      const deleteRes = await eliminarImagenApi(publicId);

      if (deleteRes.result !== "ok") {
        const errorData = await deleteRes.catch(() => null);
        throw new Error(
          errorData?.message || "No se pudo borrar la imagen anterior",
        );
      }
    } catch (error) {
        toast.error(
        "No se pudo borrar la imagen anterior:" +
          (error.response?.data?.message || error.message),
      );
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const previousPublicId = imagePublicId;

    try {
      setLoading(true);
      setSubiendoImagen?.(true);
      // 1. Pedir firma al backend
      const signRes = await getImageSignature();

      // 2. Preparar formData para Cloudinary
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signRes.apiKey);
      formData.append("timestamp", signRes.timestamp);
      formData.append("signature", signRes.signature);
      formData.append("folder", signRes.folder);

      // 3. Subir imagen directo a Cloudinary
      const uploadRes = await fetch(
        `${VITE_CLOUDINARY_URL}/${signRes.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error?.message || "Error subiendo imagen");
      }

      // 4. Guardar la nueva imagen y avisar al componente padre
      const imageData = {
        imageUrl: uploadData.secure_url,
        imagePublicId: uploadData.public_id,
      };

      setImageUrl(imageData.imageUrl);
      setImagePublicId(imageData.imagePublicId);
      onImageUploaded?.(imageData);

      if (previousPublicId) {
        await eliminarImagenAnterior(previousPublicId);
      }

    } catch (error) {
       toast.error(
        "No se pudo subir la imagen:" + (error.response?.data?.message || error.message),
      );
    } finally {
      setLoading(false);
      setSubiendoImagen?.(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      <label
        style={{
          display: "inline-block",
          padding: "10px 16px",
          background: "#222",
          color: "#fff",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {loading ? "Subiendo..." : "Subir imagen"}
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload} 
          hidden
          disabled={loading}
        />
      </label>

      {imageUrl && (
        <div style={{ marginTop: "16px" }}>
          <img
            src={imageUrl}
            alt="Imagen subida"
            style={{ width: "200px", borderRadius: "8px" }}
          />
        </div>
      )}
    </div>
  );
};

export default SubirImagen;
