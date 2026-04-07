import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../../customHook/useFetch";

interface Category {
  category_name: string;
}

interface Tag {
  tag_name: string;
}

type BlogForm = {
  title: string;
  slug: string;
  description: string;
  content: string;
  meta_title: string;
  meta_description: string;
  meta_keyword: string;
  status: "Draft" | "Published";
  category: string[];
  tag: string;
  image: File | null;
};

export function AddBlog() {
  const navigate = useNavigate();

  const objectField: BlogForm = {
    title: "",
    slug: "",
    description: "",
    content: "",
    meta_title: "",
    meta_description: "",
    meta_keyword: "",
    status: "Draft",
    category: [],
    tag: "",
    image: null,
  };

  const [formdata, setFormdata] = useState<BlogForm>(objectField);
  const [preview, setPreview] = useState<string | null>(null);

  const [categoryRaw] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/category`);
  const [tagRaw] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/tag`);

  const Categorydata = categoryRaw as Category[] | null;
  const Tagdata = tagRaw as Tag[] | null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setFormdata((prev) => ({
        ...prev,
        image: file,
      }));

      setPreview(URL.createObjectURL(file));
    }
  };

  const handleCategoryChange = (name: string) => {
    setFormdata((prev) => {
      const isAlreadySelected = prev.category.includes(name);
      if (isAlreadySelected) {
        return {
          ...prev,
          category: prev.category.filter((cat) => cat !== name),
        };
      } else {
        return { ...prev, category: [...prev.category, name] };
      }
    });
  };
  const handleSubmit = async () => {
    try {
      const formPayload = new FormData();

      for (const key in formdata) {
        if (key === "image" && formdata.image) {
          formPayload.append("image", formdata.image);
        } else if (key === "category") {
          formdata.category.forEach((cat) =>
            formPayload.append("category", cat)
          );
        } else {
          formPayload.append(key, (formdata as any)[key]);
        }
      }

      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/blog`, {
        method: "POST",
        credentials: "include",
        body: formPayload,
      });

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Blog added successfully 👌");
        setFormdata(objectField);
        setTimeout(() => navigate("/blog"), 2000);
      } else {
        toast.error(json.message);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("Something went wrong 😢");
      }
    }
  };

  return (
    <>
      <style>
        {`


.image-preview-box {
  width: 100%;
  height: 200px;
  border: 2px dashed #999;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: #f9f9f9;
  transition: border-color 0.3s ease;
  position: relative;
}

.image-preview-box:hover {
  border-color: #6366f1; /* Primary color on hover */
}



.placeholder-text {
  font-size: 12px;
  color: #888;
  text-align: center;
  padding: 10px;
}

.custom-file-input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  width: 100%;
}

.blog-v3-category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  background: #f1f5f9;
  padding: 20px;
  border-radius: 15px;
}

.blog-v3-cat-item {
  display: flex;
  align-items: center;
  cursor: pointer;
  background: #fff;
  padding: 8px 16px;
  border-radius: 50px;
  border: 1.5px solid #e2e8f0;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
}

.blog-v3-cat-item:has(input:checked) {
  background: #6366f1;
  color: #fff;
  border-color: #6366f1;
}

.blog-v3-cat-item input {
  display: none; /* Hide default checkbox */
}
`}
      </style>
      <Toaster />
      <div className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <h2 className="title">✨ Create New Tour Blog</h2>
          </div>

          <div className="common-input-form">
            <div className="title">Post Content</div>
            <div className="input-field">
              <div className="input-group common-input">
                <label>Blog Title*</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Best Places to Visit in Jaipur"
                  value={formdata.title}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Slug*</label>
                <input
                  type="text"
                  name="slug"
                  placeholder="e.g. best-places-to-visit-in-jaipur"
                  value={formdata.slug}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Short Description*</label>
                <textarea
                  name="description"
                  placeholder="Write a short summary of your blog (2-3 lines)..."
                  value={formdata.description}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                />
              </div>
              <div className="input-group common-input">
                <label>Main Content*</label>
                <textarea
                  name="content"
                  placeholder="Start writing your full blog content here..."
                  value={formdata.content}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                />
              </div>
            </div>

            {/* --- SEO --- */}
            <div className="title">SEO & Metadata</div>
            <div className="input-field">
              <div className="input-group common-input">
                <label>Meta Title</label>
                <input
                  type="text"
                  name="meta_title"
                  placeholder="SEO title (max 60 characters)"
                  value={formdata.meta_title}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Meta Keyword</label>
                <input
                  type="text"
                  name="meta_keyword"
                  placeholder="e.g. jaipur travel, rajasthan tourism"
                  value={formdata.meta_keyword}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Meta Description</label>
                <textarea
                  name="meta_description"
                  placeholder="Write a short SEO description (150-160 characters)..."
                  value={formdata.meta_description}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                />
              </div>
            </div>

            <div className="title">Categories</div>
            <div className="blog-v3-category-list">
              {Categorydata?.map((item, index) => (
                <label key={index} className="blog-v3-cat-item">
                  <input
                    type="checkbox"
                    checked={formdata.category.includes(item.category_name)}
                    onChange={() => handleCategoryChange(item.category_name)}
                  />
                  {item.category_name}
                </label>
              ))}
            </div>

            {/* --- Media & Settings --- */}
            <div className="title">Media & Settings</div>
            <div className="input-field">
              <div className="input-group common-input">
                <label>Status</label>
                <select
                  name="status"
                  value={formdata.status}
                  onChange={handleChange}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <div className="input-group common-input">
                <label>Primary Tag</label>
                <select name="tag" value={formdata.tag} onChange={handleChange}>
                  <option value="">Select Tag</option>
                  {Tagdata?.map((item, index) => (
                    <option key={index} value={item.tag_name}>
                      {item.tag_name}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className="input-group common-input"
                style={{ width: "100%" }}
              >
                <label>Featured Image</label>

                <div
                  className="image-upload-wrapper"
                  style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    className="image-preview-box"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "250px",
                      height: "250px",
                      border: "2px dashed #ccc",
                      borderRadius: "12px",
                      backgroundColor: "#fafafa",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      position: "relative",
                      flexShrink: 0,
                    }}
                    onClick={() =>
                      document.getElementById("fileInput")?.click()
                    }
                  >
                    {!preview && (
                      <span
                        style={{
                          color: "#999",
                          textAlign: "center",
                          fontSize: "14px",
                          padding: "10px",
                        }}
                      >
                        Click to add image
                      </span>
                    )}

                    <input
                      type="file"
                      id="fileInput"
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />

                    {preview && (
                      <img
                        src={preview}
                        alt="Preview"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "12px",
                        }}
                      />
                    )}
                  </div>

                  <div style={{ flexGrow: 1 }}>
                    <small style={{ color: "#666" }}>
                      * Square images look best (1:1) <br />* Click the box to
                      change the image.
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="branch_add">
          <button type="button" className="button" onClick={handleSubmit}>
            🚀 Save & Publish Blog
          </button>
        </div>
      </div>
    </>
  );
}
