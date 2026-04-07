import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import "../../../assets/css/company.css";
import { useFetch } from "../../../customHook/useFetch";

type TourPackageForm = {
  tour_code: string;
  tour_name: string;
  tour_type: string;
  country: string;
  city: string;
  supplier: string;
  language: string;
  rating: string;
  availability_from_date: string;
  availability_end_date: string;
  duration: string;
  min_child_age: string;
  max_child_age: string;
  min_youth_age: string;
  max_youth_age: string;
  min_senior_age: string;
  max_senior_age: string;
  discount_percentage: string;
  description: string;
  currency: string;
  per_adult_price: string;
  per_child_price: string;
  per_senior_price: string;
  per_youth_price: string;
  meta_title: string;
  meta_keyword: string;
  meta_description: string;
  status: "Active" | "Inactive";
  recomended: "Yes" | "No";
};

interface Country {
  country_code: string;
  country_name: string;
}

interface City {
  city_name: string;
  country_code: string;
}

export function AddTourPackage() {
  const navigate = useNavigate();

  const objectField: TourPackageForm = {
    tour_code: "",
    tour_name: "",
    tour_type: "",
    country: "",
    city: "",
    supplier: "",
    language: "",
    rating: "",
    availability_from_date: "",
    availability_end_date: "",
    duration: "",
    min_child_age: "",
    max_child_age: "",
    min_youth_age: "",
    max_youth_age: "",
    min_senior_age: "",
    max_senior_age: "",
    discount_percentage: "",
    description: "",
    currency: "",
    per_adult_price: "",
    per_child_price: "",
    per_senior_price: "",
    per_youth_price: "",
    meta_title: "",
    meta_keyword: "",
    meta_description: "",
    status: "Active",
    recomended: "No",
  };
  const [cityRaw] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/city`);

  const [countryRaw] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/country`);

  const Citydata = cityRaw as City[] | null;
  const Countrydata = countryRaw as Country[] | null;

  const [formdata, setformdata] = useState<TourPackageForm>(objectField);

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
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/tour_package`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(formdata),
        }
      );

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Package Added successfully 👌");
        setformdata(objectField);
        setTimeout(() => navigate("/tour_packages"), 2000);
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
            <h2 className="title">Add New Tour Package</h2>
            <div className="breadcrumb">
              <a href="/">Dashboard</a>
              <a href="/tour_packages">Packages</a>
            </div>
          </div>

          <div className="common-input-form">
            {/* --- Section 1: Basic Details --- */}
            <div className="title">Basic Information</div>
            <div className="input-field">
              <div className="input-group common-input">
                <label>Tour Code*</label>
                <input
                  type="text"
                  name="tour_code"
                  value={formdata.tour_code}
                  onChange={handleChange}
                  placeholder="e.g. TR-101"
                />
              </div>
              <div className="input-group common-input">
                <label>Tour Name*</label>
                <input
                  type="text"
                  name="tour_name"
                  value={formdata.tour_name}
                  onChange={handleChange}
                  placeholder="e.g. Golden Triangle"
                />
              </div>
              <div className="input-group common-input">
                <label>Tour Type</label>
                <select
                  name="tour_type"
                  value={formdata.tour_type}
                  onChange={handleChange}
                >
                  <option value="">Select Type</option>
                  <option value="Group">Group</option>
                  <option value="Private">Private</option>
                </select>
              </div>
              <div className="input-group common-input">
                <label>Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={formdata.supplier}
                  onChange={handleChange}
                  placeholder="Supplier Name"
                />
              </div>
            </div>

            {/* --- Section 2: Location & Timing --- */}
            <div className="title">Location & Availability</div>
            <div className="input-field">
              <div className="input-group common-input">
                <label>Country</label>
                <select
                  name="country"
                  value={formdata.country}
                  onChange={handleChange}
                >
                  <option value="">Select Country</option>

                  {Countrydata && Countrydata.length > 0 ? (
                    Countrydata.map((item: Country, index: number) => (
                      <option key={index} value={item.country_code}>
                        {item.country_name}
                      </option>
                    ))
                  ) : (
                    <option disabled>No countries available</option>
                  )}
                </select>
              </div>

              {/* City */}
              <div className="input-group common-input">
                <label>City</label>
                <select
                  name="city"
                  value={formdata.city}
                  onChange={handleChange}
                >
                  <option value="">Select City</option>

                  {Citydata &&
                  Citydata.filter(
                    (c: City) => c.country_code === formdata.country
                  ).length > 0 ? (
                    Citydata.filter(
                      (c: City) => c.country_code === formdata.country
                    ).map((city: City, index: number) => (
                      <option key={index} value={city.city_name}>
                        {city.city_name}
                      </option>
                    ))
                  ) : (
                    <option disabled>No cities available</option>
                  )}
                </select>
              </div>
              <div className="input-group common-input">
                <label>From Date</label>
                <input
                  type="date"
                  name="availability_from_date"
                  value={formdata.availability_from_date}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>End Date</label>
                <input
                  type="date"
                  name="availability_end_date"
                  value={formdata.availability_end_date}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Duration (e.g. 3 Days)</label>
                <input
                  type="text"
                  name="duration"
                  value={formdata.duration}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Language</label>
                <input
                  type="text"
                  name="language"
                  value={formdata.language}
                  onChange={handleChange}
                  placeholder="English, Hindi"
                />
              </div>
            </div>

            {/* --- Section 3: Pricing & Discounts --- */}
            <div className="title">Pricing (Per Person)</div>
            <div className="input-field">
              <div className="addition_input_form common-input">
                <label>Currency</label>
                <select
                  name="currency"
                  value={formdata.currency}
                  onChange={handleChange}
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div className="addition_input_form common-input">
                <label>Adult Price</label>
                <input
                  type="number"
                  name="per_adult_price"
                  value={formdata.per_adult_price}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Child Price</label>
                <input
                  type="number"
                  name="per_child_price"
                  value={formdata.per_child_price}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Youth Price</label>
                <input
                  type="number"
                  name="per_youth_price"
                  value={formdata.per_youth_price}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Senior Price</label>
                <input
                  type="number"
                  name="per_senior_price"
                  value={formdata.per_senior_price}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Discount (%)</label>
                <input
                  type="number"
                  name="discount_percentage"
                  value={formdata.discount_percentage}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* --- Section 4: Age Limits --- */}
            <div className="title">Age Configuration</div>
            <div className="input-field">
              <div className="addition_input_form common-input">
                <label>Min Child Age</label>
                <input
                  type="number"
                  name="min_child_age"
                  value={formdata.min_child_age}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Max Child Age</label>
                <input
                  type="number"
                  name="max_child_age"
                  value={formdata.max_child_age}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Min Senior Age</label>
                <input
                  type="number"
                  name="min_senior_age"
                  value={formdata.min_senior_age}
                  onChange={handleChange}
                />
              </div>

              <div className="addition_input_form common-input">
                <label>Max Senior Age</label>
                <input
                  type="number"
                  name="max_senior_age"
                  value={formdata.max_senior_age}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Min Youth Age</label>
                <input
                  type="number"
                  name="min_youth_age"
                  value={formdata.min_youth_age}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Max Youth Age</label>
                <input
                  type="number"
                  name="max_youth_age"
                  value={formdata.max_youth_age}
                  onChange={handleChange}
                />
              </div>
              <div className="addition_input_form common-input">
                <label>Rating (1-5)</label>
                <input
                  type="number"
                  name="rating"
                  value={formdata.rating}
                  onChange={handleChange}
                  min="1"
                  max="5"
                />
              </div>
            </div>

            {/* --- Section 5: Description & SEO --- */}
            <div className="title">Description & SEO</div>
            <div className="input-field">
              <div className="input-group full-group common-input">
                <label>Package Description</label>
                <textarea
                  className="common-input"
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
                <label>Meta Title</label>
                <input
                  type="text"
                  name="meta_title"
                  value={formdata.meta_title}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group common-input">
                <label>Meta Keywords</label>
                <input
                  type="text"
                  name="meta_keyword"
                  value={formdata.meta_keyword}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group full-group common-input">
                <label>Meta Description</label>
                <input
                  type="text"
                  name="meta_description"
                  value={formdata.meta_description}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* --- Section 6: Status --- */}
            <div className="title">Settings</div>
            <div className="input-field">
              <div className="addition_input_form common-input">
                <label>Status</label>
                <select
                  name="status"
                  value={formdata.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="addition_input_form common-input">
                <label>Recommended</label>
                <select
                  name="recomended"
                  value={formdata.recomended}
                  onChange={handleChange}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            </div>

            <div className="branch_add">
              <button type="button" className="button" onClick={handleSubmit}>
                Save Tour Package
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
