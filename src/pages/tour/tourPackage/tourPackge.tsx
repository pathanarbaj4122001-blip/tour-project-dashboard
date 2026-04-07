import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";

type PackageItem = {
  id: string | number;
  tour_name: string;
  city: string;
  country: string;
  tour_type: string;
  status: string;
  recomended: string;
};

export function TourPackagePage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);

  const [packages, , setPackages] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package`
  );

  const [success, errormsg, DeletePackage] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package`
  );
  const [searchTerm, setSearchTerm] = useState("");

  const filterePackage = (packages || []).filter(
    (item: PackageItem) =>
      item.tour_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<PackageItem[]>(filterePackage || [], 5);
  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (packages)
          setPackages(packages.filter((item: any) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeletePackage(id);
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
            <div className="title">Package List</div>

            <ul className="breadcrumb">
              <div id="P-D-search">
                <input
                  placeholder="Search package.."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_package">
                  <i className="fa fa-plus" /> Add Package
                </Link>
              </li>
            </ul>
          </div>

          <div className="common-input-form common-input spacing">
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Recommended</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: any) => (
                        <tr key={item.id}>
                          <td>
                            {item.tour_name}
                            <div>
                              <Link to={`/highlight/${item.id}`}>
                                Manage Highlights
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_include/${item.id}`}>
                                Manage Include
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_exclude/${item.id}`}>
                                Manage Excludes
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_itinerary/${item.id}`}>
                                Manage Itinerary
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_gallery/${item.id}`}>
                                Manage Gallery
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_term_condition/${item.id}`}>
                                Manage Term Condition
                              </Link>
                            </div>
                            <div>
                              <Link to={`/tour_cancellation/${item.id}`}>
                                Manage Cancellation
                              </Link>
                            </div>
                          </td>
                          <td>{item.city} </td>
                          <td>{item.tour_type}</td>
                          <td>{item.status}</td>
                          <td>{item.recomended}</td>
                          <td>
                            <Link to={`/update_package/${item.id}`}>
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
                      <td colSpan={6}>No packages found</td>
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
