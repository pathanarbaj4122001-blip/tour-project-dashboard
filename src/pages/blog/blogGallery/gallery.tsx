import { useEffect, useState, useRef } from "react";

import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";
import "./BlogGallery.css"; 

interface BlogGallery {
  id: number;
  image: string;
}

interface TourBlog {
  id: number;
  title: string;
}

export const BlogGalleryPage = () => {
  const { id } = useParams<{ id: string }>();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [galleryData, fetchdata, setGalleryData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/blog_gallery/${id}`
  );

  const [blogData] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/blog/${id}`);

  const [success, errormsg, DeleteGallery] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/blog_gallery`
  );

  const gallery = (galleryData as BlogGallery[] | null) || [];
  const Blog = (blogData as TourBlog[]) || [];
  console.log(Blog);
  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(gallery, 4);

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);
      const updated = gallery?.filter((item) => item.id !== deleteId) || [];
      setGalleryData(updated);
      setDeleteId(null);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    DeleteGallery(id);
  };

  const handleView = (imageName: string) => {
    const imageUrl = `${import.meta.env.VITE_IMAGE_BASE_BLOG_URL}/${imageName}`;
    window.open(imageUrl, "_blank", "noreferrer");
  };

  const handelSubmit = async () => {
    if (!id || !selectedFile) {
      toast.error("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/blog_gallery/${id}`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const json = await res.json();

      if (res.ok) {
        setSelectedFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        fetchdata();
      } else {
        toast.error(json.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="tgp-dashboard-wrapper">
      <Toaster position="top-right" />

      <div className="tgp-container">
      
        <header className="tgp-header-card">
          <div className="tgp-header-content">
            <h1 className="tgp-main-title">
              {Blog?.[0]?.title || "Blog Gallery Management"}
            </h1>
            <p className="tgp-subtitle">
              Manage and upload high-quality visuals for this blog
            </p>
          </div>
        </header>

        <div className="tgp-grid-layout">
         
          <aside className="tgp-upload-sidebar">
            <div className="tgp-card">
              <h3 className="tgp-card-title">Add New Image</h3>
              <div className="tgp-upload-zone">
                {previewUrl ? (
                  <div className="tgp-preview-container">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="tgp-image-preview"
                    />
                    <button
                      className="tgp-remove-preview"
                      onClick={() => {
                        setPreviewUrl(null);
                        setSelectedFile(null);
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="tgp-upload-placeholder">
                    <p>🖼️ Clickl select image</p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileChange}
                  className="tgp-file-input"
                />
              </div>
              <button className="tgp-primary-btn" onClick={handelSubmit}>
                Confirm Upload
              </button>
            </div>
          </aside>

          
          <main className="tgp-gallery-main">
            <div className="tgp-card">
              <div className="tgp-card-header">
                <h3 className="tgp-card-title">Current Gallery</h3>
                <span className="tgp-badge">{gallery.length} Images</span>
              </div>

              <div className="tgp-gallery-grid">
                {values.length > 0 ? (
                  values.slice(firstPageOfItem, lastPageOfItem).map((item) => (
                    <div key={item.id} className="tgp-gallery-item">
                      <img
                        src={`${import.meta.env.VITE_IMAGE_BASE_BLOG_URL}/${item.image}`}
                        alt="Tour"
                        className="tgp-gallery-img"
                      />
                      <div className="tgp-item-overlay">
                        <button
                          className="tgp-view-btn"
                          onClick={() => handleView(item.image)}
                        >
                          View
                        </button>
                        <button
                          className="tgp-delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="tgp-empty-state">
                    <p>No images found. Start by uploading one!</p>
                  </div>
                )}
              </div>

            
              {totalPage > 1 && (
                <div className="tgp-pagination-bar">
                  <button
                    className="tgp-pagi-btn"
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  <div className="tgp-pagi-info">
                    Page <strong>{currentPage}</strong> of {totalPage}
                  </div>
                  <button
                    className="tgp-pagi-btn"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPage}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
