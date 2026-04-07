import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";


type SubscriptionItem = {
  id: string | number;
  client_name: string;
  client_email: string;
  phone: string;
  plan: string;
  billing_cycle: string;
  flight_suppliers: string[]; 
  hotel_suppliers: string[];
};

export function SubscriptionPage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [subscriptions, , setSubscriptions] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/subscription`
  );

  const [success, errormsg, DeleteSubscription] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/subscription`
  );


  const filteredSubscriptions = (subscriptions || []).filter(
    (item: SubscriptionItem) =>
      item.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.client_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.plan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.billing_cycle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const [
    values, 
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<SubscriptionItem>(filteredSubscriptions || [], 5);

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (subscriptions)
          setSubscriptions(subscriptions.filter((item:SubscriptionItem) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeleteSubscription(id);
  };

  return (
    <>
     <style>
        {`
.breadcrumb {
    display: -webkit-box;
    display: -ms-flexbox;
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
            <div className="title">All Subscriptions</div>

            <ul className="breadcrumb">
              <div id="P-D-search">
                <input
                  placeholder="Search subscriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_subscription">
                  <i className="fa fa-plus" /> Add Subscription
                </Link>
              </li>
            </ul>
          </div>

          <div className="common-input-form common-input spacing">
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Plan</th>
                    <th>Billing Cycle</th>    
                    <th>Flight</th>
                    <th>Hotel</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: SubscriptionItem) => (
                        <tr key={item.id}>
                          <td>{item.client_name}</td>
                          <td>{item.client_email}</td>
                          <td>{item.phone}</td>
                          <td>{item.plan}</td>
                          <td>{item.billing_cycle}</td>
                         
                          <td>{item.flight_suppliers?.join(", ") || ""}</td>
                          <td>{item.hotel_suppliers?.join(", ") || ""}</td>
                          <td>
                            <Link to={`/update_subscription/${item.id}`}>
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
                      <td colSpan={9}>No subscriptions found</td>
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