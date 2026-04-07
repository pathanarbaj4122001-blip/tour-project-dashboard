import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";

type PlanItem = {
  id: string | number;
  plan_name: string;
  price_per_month: string;
  max_hotels: string;
  api_calls: string;
  max_suppliers: string;
  support_level: string;
};

export function PlanPage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [plans, , setPlans] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/plans`
  );

  const [success, errormsg, DeletePlan] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/plans`
  );

  const filteredPlans = (plans || []).filter(
    (item: PlanItem) =>
      (item.plan_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.price_per_month || "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (item.max_hotels || "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (item.api_calls || "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (item.max_suppliers || "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (item.support_level || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<PlanItem>(filteredPlans || [], 5);

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (plans)
          setPlans(plans.filter((item: PlanItem) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeletePlan(id);
  };

  return (
    <>
      <style>
        {`
.breadcrumb {
    display: flex;
    align-items: center;
    gap: 5px;
}
#P-D-search input{
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid #cfd4da;
  outline: none;
  transition: 0.2s;
}
`}
      </style>
      <Toaster />

      <section className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <div className="title">All Plans</div>

            <ul className="breadcrumb">
              <div id="P-D-search">
                <input
                  placeholder="Search plans..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_plans">
                  <i className="fa fa-plus" /> Add Plan
                </Link>
              </li>
            </ul>
          </div>

          <div className="common-input-form common-input spacing">
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Plan Name</th>
                    <th>Price / Month</th>
                    <th>Max Hotels</th>
                    <th>API Calls</th>
                    <th>Max Suppliers</th>
                    <th>Support Level</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: PlanItem) => (
                        <tr key={item.id}>
                          <td>{item.plan_name}</td>
                          <td>{item.price_per_month}</td>
                          <td>{item.max_hotels}</td>
                          <td>{item.api_calls}</td>
                          <td>{item.max_suppliers}</td>
                          <td>{item.support_level}</td>

                          <td>
                            <Link to={`/update_plans/${item.id}`}>
                              <i className="fa-regular fa-pen-to-square" />
                            </Link>{" "}
                            ||{" "}
                            <span
                              onClick={() => handleDelete(item.id)}
                              className="trash_btn"
                            >
                              <i className="fa fa-trash" />
                            </span>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan={10}>No plans found</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="pagi-btn">
                <button onClick={handlePrevPage}>{currentPage}</button>
                <span>To</span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPage}
                >
                  {currentPage === totalPage ? currentPage : currentPage + 1}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
