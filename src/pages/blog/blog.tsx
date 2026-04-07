import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";


type BlogItem = {
  id: string | number;
  title: string;
  category: string;
  slug: string;
  status: string;
};

export function BlogPage() {
  const [deleteId, setDeleteId] = useState<string | number | null>(null);

  const [blog, , setBlog] = useFetch(`${import.meta.env.VITE_API_BASE_URL}/blog`);

  const [success, errormsg, DeleteBlog] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/blog`
  );
  const [searchTerm, setSearchTerm] = useState("");

  const filterePackage = (blog || []).filter(
    (item: BlogItem) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination<BlogItem>(filterePackage || [], 5); 

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        if (blog) setBlog(blog.filter((item: BlogItem) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: string | number) => {
    setDeleteId(id);
    DeleteBlog(id);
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
            <div className="title">All Blog</div>

            <ul className="breadcrumb">
              <div id="P-D-search">
                <input
                  placeholder="Search blog.."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <li>
                <Link to="/add_blog">
                  <i className="fa fa-plus" /> Add Blog
                </Link>
              </li>
            </ul>
          </div>

          <div className="common-input-form common-input spacing">
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Slug</th>
                    <th>Gallery</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {values && values.length > 0 ? (
                    values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: BlogItem) => (
                        <tr key={item.id}>
                          <td>{item.title}</td>
                          <td>{item.category} </td>
                          <td>{item.slug}</td>
                          <td>
                            <Link to={`/blog_gallery/${item.id}`}>
                            <i className="fa-regular fa-image" title="Open Gallery" style={{ fontSize: "18px", color: "#4f46e5", cursor: "pointer" }} />
                            </Link>
                          </td>
                          <td>{item.status}</td>
      
                          <td>
                            <Link to={`/update_blog/${item.id}`}>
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
                      <td colSpan={6}>No blog found</td>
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
