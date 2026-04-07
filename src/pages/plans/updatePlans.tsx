import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

type PlanForm = {
  plan_name: string;
  price_per_month: string;
  max_hotels: string;
  api_calls: string;
  max_suppliers: string;
  support_level: string;
  start_date: string;
  expiry_date: string;
  plan_description: string;
};

export function UpdatePlan() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const objectField: PlanForm = {
    plan_name: "",
    price_per_month: "",
    max_hotels: "",
    api_calls: "",
    max_suppliers: "",
    support_level: "",
    start_date: "",
    expiry_date: "",
    plan_description: "",
  };

  const [formdata, setFormdata] = useState<PlanForm>(objectField);

  useEffect(() => {
    const fetchPlan = async () => {
      if (!id) return;
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/plans/${id}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (data) {
          
          const startDate = data.start_date
            ? new Date(data.start_date).toISOString().split("T")[0]
            : "";
          const expiryDate = data.expiry_date
            ? new Date(data.expiry_date).toISOString().split("T")[0]
            : "";

          setFormdata({
            plan_name: data.plan_name || "",
            price_per_month: data.price_per_month || "",
            max_hotels: data.max_hotels || "",
            api_calls: data.api_calls || "",
            max_suppliers: data.max_suppliers || "",
            support_level: data.support_level || "",
            start_date: startDate,
            expiry_date: expiryDate,
            plan_description: data.plan_description || "",
          });
        }
      } catch (err) {
        toast.error("Failed to fetch plan data 😢");
      }
    };

    fetchPlan();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!id) return;
  
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/plans/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formdata),
      });
  
      const json = await res.json();
  
      if (res.ok) { 
          toast.success(json.message);
          setTimeout(() => navigate("/plans"), 1500);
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
            <h2 className="title">✨ Update Plan</h2>
          </div>

          <div className="common-input-form">
            <div className="input-field">
              <div className="input-group common-input">
                <label>Plan Name*</label>
                <input
                  type="text"
                  name="plan_name"
                  placeholder="Enter plan name"
                  value={formdata.plan_name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group common-input">
                <label>Price / Month ($)*</label>
                <input
                  type="text"
                  name="price_per_month"
                  placeholder="Enter monthly price"
                  value={formdata.price_per_month}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group common-input">
                <label>Max Hotels*</label>
                <input
                  type="text"
                  name="max_hotels"
                  placeholder="Maximum number of hotels allowed"
                  value={formdata.max_hotels}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group common-input">
                <label>API Calls / Month*</label>
                <input
                  type="text"
                  name="api_calls"
                  placeholder="Number of API calls allowed per month"
                  value={formdata.api_calls}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group common-input">
                <label>Max Suppliers*</label>
                <input
                  type="text"
                  name="max_suppliers"
                  placeholder="Maximum number of suppliers allowed"
                  value={formdata.max_suppliers}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group common-input">
                <label>Support Level*</label>
                <select
                  name="support_level"
                  value={formdata.support_level}
                  onChange={handleChange}
                >
                  <option value="">Select Support Level</option>
                  <option value="Basic">Basic</option>
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div className="input-group common-input">
                <label>Plan Description*</label>
                <textarea
                  name="plan_description"
                  placeholder="Enter a brief description of the plan"
                  value={formdata.plan_description}
                  onChange={handleChange}
                  style={{ width: "100%", border: "1px solid #ccc", padding: "10px" }}
                />
              </div>
            </div>

            <div className="branch_add">
              <button type="button" className="button" onClick={handleSubmit}>
                🚀 Save & Publish Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}