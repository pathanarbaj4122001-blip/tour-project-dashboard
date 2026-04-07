import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import "../../assets/css/company.css";

type CategoryForm = {
  category_name: string;
  slug: string;
  description: string;
  status: "Active" | "Inactive";
};

export function AddCategory() {
  const navigate = useNavigate();

  const objectField: CategoryForm = {
    category_name: "",
    slug: "",
    description: "",
    status: "Active",
  };

  const [formdata, setformdata] = useState<CategoryForm>(objectField);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/category`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formdata),
      });

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Category added successfully 👌");
        setformdata(objectField);
        setTimeout(() => navigate("/category"), 2000);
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
      <div className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <h2 className="title">Add New Category</h2>
            <div className="breadcrumb">
              <a href="/">Dashboard</a>
              <a href="/category">Category</a>
            </div>
          </div>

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
