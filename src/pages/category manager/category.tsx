import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";

type CategoryItem = {
  id: string | number;
  category_name: string;
  slug: string;
  description: string;
  status: string;
};

export function CategoryPage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);

  const [category, , setCategory] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/category`
  );

  const [success, errormsg, DeleteCategory] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/category`
  );

  const [searchTerm, setSearchTerm] = useState("");

  const filterecategory = (category || []).filter(
    (item: CategoryItem) =>
      item.category_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<CategoryItem>(filterecategory || [], 5);

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (category)
          setCategory(category.filter((item: CategoryItem) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeleteCategory(id);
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
            <div className="title">All Category</div>
            <p>Total Category : {values.length}</p>
            <ul className="breadcrumb">
              <div id="C-D-search">
                <input
                  placeholder="Search category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_category">
                  <i className="fa fa-plus" /> Add Category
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
                    <th>Category Name</th>
                    <th>Slug</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: CategoryItem, ind: number) => (
                        <tr key={item.id}>
                          <td>{firstPageOfItem + ind + 1}</td>
                          <td>{item.category_name} </td>
                          <td>{item.slug}</td>
                          <td>{item.status}</td>
                          <td>
                            <Link to={`/update_category/${item.id}`}>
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
