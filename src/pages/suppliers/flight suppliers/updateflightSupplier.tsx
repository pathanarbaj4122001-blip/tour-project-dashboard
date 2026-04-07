import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import "../../../assets/css/company.css";

type FlightSupplier = {
  name: string;
  code: string;
  status: string;
};

export function UpdateFlightSuppliers() {
  const { id } = useParams();
  const navigate = useNavigate();

  const objectField: FlightSupplier = {
    name: "",
    code: "",
    status: "Active",
  };

  const [formdata, setformdata] = useState<FlightSupplier>(objectField);

  async function fetchPackage() {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/flight_suppliers/${id}`,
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

  const handleSubmit = async (): Promise<void> => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/flight_suppliers/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formdata),
        }
      );

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Update successfully 👌");
        setTimeout(() => navigate("/flight_suppliers"), 2000);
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
            <h2 className="title">✨ Update Flight Supplier</h2>
          </div>

          <div className="common-input-form">
            <div className="input-field">
              <div className="input-group common-input">
                <label>Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formdata.name}
                  onChange={handleChange}
                  placeholder="Enter flight supplier..."
                />
              </div>
              <div className="input-group common-input">
                <label>Code*</label>
                <input
                  type="text"
                  name="code"
                  value={formdata.code}
                  onChange={handleChange}
                  placeholder="Enter code..."
                />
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

              <div className="branch_add">
                <button type="button" className="button" onClick={handleSubmit}>
                  Save Supplier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
