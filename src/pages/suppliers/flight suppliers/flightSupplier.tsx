import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";

type FlightSupplier = {
  id: string | number;
  name: string;
  code: string;
  status: string;
};

export function FlightSuppliersPage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);

  const [spFlight, , setSpflight] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/flight_suppliers`
  );

  const [success, errormsg, DeleteSpflight] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/flight_suppliers`
  );

  const [searchTerm, setSearchTerm] = useState("");

  const filtereflight = (spFlight || []).filter(
    (item: FlightSupplier) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<FlightSupplier>(filtereflight || [], 5);

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (spFlight)
          setSpflight(
            spFlight.filter((item: FlightSupplier) => item.id !== deleteId)
          );
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeleteSpflight(id);
  };

  return (
    <>
      <Toaster />
      <style>
        {`
.breadcrumb {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: center;
    gap: 5px;
}
#C-D-search input{
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid #cfd4da;
  outline: none;
  transition: 0.2s;
}
`}
      </style>
      <section className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <div className="title">All Flight Suppliers</div>
            <p>Total Flight : {values.length}</p>
            <ul className="breadcrumb">
              <div id="C-D-search">
                <input
                  placeholder="Search supplier..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_flight_suppliers">
                  <i className="fa fa-plus" /> Add Flight Suppliers
                </Link>
              </li>
            </ul>
          </div>

          <div className="common-input-form common-input spacing">
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Sr. No.</th>
                    <th>Flight Supplier</th>
                    <th>Code</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: FlightSupplier, ind: number) => (
                        <tr key={item.id}>
                          <td>{firstPageOfItem + ind + 1}</td>
                          <td>{item.name} </td>
                          <td>{item.code}</td>
                          <td>{item.status}</td>
                          <td>
                            <Link to={`/update_flight_suppliers/${item.id}`}>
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
                      <td colSpan={6}>No category found</td>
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
