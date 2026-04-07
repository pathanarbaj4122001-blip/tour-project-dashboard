import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";


interface Highlight {
  id: number;
  highlights: string;
}
export function TourHighlightPage() {
  const { id } = useParams();
  const [deleteId, setDeleteId] = useState(null);

  const [highlight, fetchHighlight, setHighlight] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/highlight/${id}`
  );
  const [Package] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package/${id}`
  );

  const [success, errormsg, DeleteHighlight] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/highlight`
  );

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(highlight || [], 5);

  useEffect(() => {
    if (success && deleteId) {
      toast.success(success);
      setTimeout(() => {
        setHighlight(highlight.filter((item: any) => item.id !== deleteId));
        setDeleteId(null);
      }, 800);
    }
    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: any) => {
    setDeleteId(id);
    DeleteHighlight(id);
  };

  const [formdata, setformdata] = useState({ id: null as number | null, highlights: "" });

  const handleEdit = (item: Highlight) => {
    setformdata({
      id: item.id,
      highlights: item.highlights,
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  };



  const handleSubmit = async () => {
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate ? `${import.meta.env.VITE_API_BASE_URL}/highlight/${formdata.id}` : `${import.meta.env.VITE_API_BASE_URL}/highlight/${id}`
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ highlights: formdata.highlights }),
      });
  
      const json = await res.json();
  
      if (res.ok) {
        toast.success(json.message || "Highlight data added successfully 👌");
        setformdata({ id: null, highlights: "" }); 
        fetchHighlight(); 
      } else {
        toast.error(json.message)
      }
    } catch (err: unknown) {
      if (err instanceof Error) toast.error(err.message);
      else toast.error("Something went wrong 😢");
    }
  };

  return (
    <>
      <Toaster />
      <section className="min-div" style={{ backgroundColor: "#f0f3f7", padding: "0px 0px" }}>
        <div className="container">
          <div className="common-input-form">
            <div className="title">{Package?.[0]?.tour_name}</div>
            <div className="input-field">
              <div className="input-group full-group common-input">
                <label>Tour Package Highlight</label>
             
                  <textarea className="common-input" placeholder="Enter tour package highlights" name="highlights" value={formdata.highlights} onChange={handleChange}  style={{width: '100%', border: '1px solid #ccc', padding: '10px'}}></textarea>
              </div>
            </div>

            <div className="branch_add" >
              <button type="button" className="button" onClick={handleSubmit}>
                Submit
              </button>
            </div>

            {highlight && highlight.length > 0 ? (
              <div className="full_table">
                <table className="tabel_list bg">
                  <thead>
                    <tr>
                      <th>Highlight</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {values
                      .slice(firstPageOfItem, lastPageOfItem)
                      .map((item: any) => (
                        <tr key={item.id}>
                
                          <td  style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}>{item.highlights}</td>
                          <td>
                          <span onClick={() => handleEdit(item)} className="trash_btn">
                          <i className="fa-regular fa-pen-to-square" />{" "}
                            </span>
                            
                            ||{" "}
                            <span onClick={() => handleDelete(item.id)} className="trash_btn">
                              <i className="fa fa-trash" />{" "}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>

                <div className="pagi-btn">
                  <button onClick={handlePrevPage}>{currentPage}</button>
                  <span>To</span>
                  <button onClick={handleNextPage} disabled={currentPage === totalPage}>
                    {currentPage === totalPage ? currentPage : currentPage + 1}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}