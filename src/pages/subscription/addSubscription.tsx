import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../../customHook/useFetch";

interface FlightSupplier {
  name: string;
}

interface HotelSupplier {
  name: string;
}

interface Plans {
  plan_name: string;
}

type SubscriptionForm = {
  client_name: string;
  client_email: string;
  phone: string;
  plan: string;
  billing_cycle: string;
  start_date: string;
  expiry_date: string;
  flight_suppliers: string[];
  hotel_suppliers: string[];
};

export function AddSubscription() {
  const navigate = useNavigate();

  const objectField: SubscriptionForm = {
    client_name: "",
    client_email: "",
    phone: "",
    plan: "",
    billing_cycle: "",
    start_date: "",
    expiry_date: "",
    flight_suppliers: [],
    hotel_suppliers: [],
  };

  const [formdata, setFormdata] = useState<SubscriptionForm>(objectField);

  const [flightsupplierRaw] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/flight_suppliers/active`
  );
  const [hotelsupplierRaw] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/hotel_suppliers/active`
  );
  const [plansRaw] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/plans`);

  const FlightSupplierdata = flightsupplierRaw as FlightSupplier[] | null;
  const HotelSupplierdata = hotelsupplierRaw as HotelSupplier[] | null;
  const Plandata = plansRaw as Plans[] | null;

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

  const handleFlightSupplierChange = (name: string) => {
    setFormdata((prev) => {
      const exists = prev.flight_suppliers.includes(name);

      return {
        ...prev,
        flight_suppliers: exists
          ? prev.flight_suppliers.filter((item) => item !== name)
          : [...prev.flight_suppliers, name],
      };
    });
  };

  const handleHotelSupplierChange = (name: string) => {
    setFormdata((prev) => {
      const exists = prev.hotel_suppliers.includes(name);

      return {
        ...prev,
        hotel_suppliers: exists
          ? prev.hotel_suppliers.filter((item) => item !== name)
          : [...prev.hotel_suppliers, name],
      };
    });
  };

  const handleSubmit = async (): Promise<void> => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/subscription`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formdata),
        }
      );

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Subscription added successfully 👌");
        setFormdata(objectField);
        setTimeout(() => navigate("/subscription"), 2000);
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
      <style>
        {`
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

.blog-v3-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  background: #f1f5f9;
  padding: 20px;
  border-radius: 15px;
}

.blog-v3-item {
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

.blog-v3-item:has(input:checked) {
  background: #6366f1;
  color: #fff;
  border-color: #6366f1;
}

.blog-v3-item input {
  display: none;
}
`}
      </style>
      <Toaster />
      <div className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <h2 className="title">✨ Create New Subscription</h2>
          </div>

          <div className="common-input-form">
            <div className="input-field">
              {/* Client Name */}
              <div className="input-group common-input">
                <label>Client Name*</label>
                <input
                  type="text"
                  name="client_name"
                  placeholder="Enter client name"
                  value={formdata.client_name}
                  onChange={handleChange}
                />
              </div>

              {/* Client Email */}
              <div className="input-group common-input">
                <label>Client Email*</label>
                <input
                  type="email"
                  name="client_email"
                  placeholder="Enter client email"
                  value={formdata.client_email}
                  onChange={handleChange}
                />
              </div>

              {/* Phone */}
              <div className="input-group common-input">
                <label>Phone / WhatsApp*</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone or WhatsApp number"
                  value={formdata.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Plan */}
              <div className="input-group common-input">
                <label>Plan*</label>
                <select
                  name="plan"
                  value={formdata.plan}
                  onChange={handleChange}
                >
                  {Plandata?.map((item) => (
                    <option value={item.plan_name}>{item.plan_name}</option>
                  ))}
                </select>
              </div>

              {/* Billing Cycle */}
              <div className="input-group common-input">
                <label>Billing Cycle*</label>
                <select
                  name="billing_cycle"
                  value={formdata.billing_cycle}
                  onChange={handleChange}
                >
                  <option value="">Select Billing Cycle</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>

              {/* Start Date */}
              <div className="input-group common-input">
                <label>Start Date*</label>
                <input
                  type="date"
                  name="start_date"
                  value={formdata.start_date}
                  onChange={handleChange}
                />
              </div>

              {/* Expiry Date */}
              <div className="input-group common-input">
                <label>Expiry Date*</label>
                <input
                  type="date"
                  name="expiry_date"
                  value={formdata.expiry_date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="title">Flight Suppliers</div>
            <div className="blog-v3-list">
              {FlightSupplierdata?.map((item, index) => (
                <label key={index} className="blog-v3-item">
                  <input
                    type="checkbox"
                    checked={formdata.flight_suppliers.includes(item.name)}
                    onChange={() => handleFlightSupplierChange(item.name)}
                  />
                  {item.name}
                </label>
              ))}
            </div>

            <div className="title">Hotel Suppliers</div>
            <div className="blog-v3-list">
              {HotelSupplierdata?.map((item, index) => (
                <label key={index} className="blog-v3-item">
                  <input
                    type="checkbox"
                    checked={formdata.hotel_suppliers.includes(item.name)}
                    onChange={() => handleHotelSupplierChange(item.name)}
                  />
                  {item.name}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="branch_add">
          <button type="button" className="button" onClick={handleSubmit}>
            🚀 Save Subscription
          </button>
        </div>
      </div>
    </>
  );
}
