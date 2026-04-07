import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import "../../assets/css/company.css";

type CategoryForm = {
  category_name: string;
  slug: string;
  description: string;
  status: "Active" | "Inactive";
};

export function UpdateCategory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const objectField: CategoryForm = {
    category_name: "",
    slug: "",
    description: "",
    status: "Active",
  };

  const [formdata, setformdata] = useState<CategoryForm>(objectField);

  async function fetchPackage() {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/category/${id}`,
        { credentials: "include" }
      );
      const data = await response.json();
      const packageData = Array.isArray(data) ? data[0] : data;
      if (packageData) setformdata(packageData);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (id) fetchPackage();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type, files } = e.target as any;
    setformdata((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async () => {
    if (!id) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/category/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(formdata),
        }
      );

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message);
        setTimeout(() => navigate("/category"), 1500);
      } else {
        toast.error(json.message);
      }
    } catch (err: unknown) {
      if (err instanceof Error) toast.error(err.message);
      else toast.error("Something went wrong 😢");
    }
  };

  return (
    <>
      <Toaster />
      <div
        className="min-div"
        style={{ backgroundColor: "#f0f3f7", padding: "0px 0px" }}
      >
        <div className="container">
          <div className="common-input-form">
            <div className="input-field">
              <div className="input-group common-input">
                <label>Category Name*</label>
                <input
                  type="text"
                  name="category_name"
                  value={formdata.category_name}
                  onChange={handleChange}
                  placeholder="Enter category name..."
                />
              </div>
              <div className="input-group common-input">
                <label>Slug*</label>
                <input
                  type="text"
                  name="slug"
                  value={formdata.slug}
                  onChange={handleChange}
                  placeholder="Enter slug..."
                />
              </div>

              <div className="input-group common-input">
                <label>Description</label>
                <textarea
                  className="common-input"
                  placeholder="Enter descripation..."
                  name="description"
                  value={formdata.description}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                ></textarea>
              </div>
              <div className="input-group common-input">
                <label>Status</label>
                <select
                  name="status"
                  value={formdata.status}
                  onChange={handleChange}
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="branch_add">
              <button type="button" className="button" onClick={handleSubmit}>
                Save Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
