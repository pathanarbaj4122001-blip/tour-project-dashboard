import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";


interface TourInclude {
  id: number;
  include_name: string;
}

interface TourPackage {
  id: number;
  tour_name: string;
}

interface FormDataType {
  id: number | null;
  include_name: string;
}


export const TourIncludePage = () => {
  const { id } = useParams<{ id: string }>();

  const [deleteId, setDeleteId] = useState<number | null>(null);


  const [includeData, fetchdata, setIncludeData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_include/${id}`
  );

  const [packageData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package/${id}`
  );

  const [success, errormsg, DeleteInclude] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/tour_include`
  );

  const include = includeData as TourInclude[] | null;
  const Package = packageData as TourPackage[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(include ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    include_name: "",
  });



  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      setTimeout(() => {
        const updated =
          include?.filter((item) => item.id !== deleteId) || [];
        setIncludeData(updated);
        setDeleteId(null);
      }, 800);
    }

    if (errormsg) {
      toast.error(errormsg);
    }
  }, [success, errormsg]);



  const handleDelete = (deleteId: number) => {
    setDeleteId(deleteId);
    DeleteInclude(deleteId);
  };

  const handleEdit = (item: TourInclude) => {
    setformdata({
      id: item.id,
      include_name: item.include_name,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
 
  const handleSubmit = async () => {
    if (!id) return;
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate ? `${import.meta.env.VITE_API_BASE_URL}/tour_include/${formdata.id}` : `${import.meta.env.VITE_API_BASE_URL}/tour_include/${id}`
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          include_name: formdata.include_name,
        }),
      });
  
      const json = await res.json();
  
      if (res.ok) {
        toast.success(json.message || "Include dataadded successfully 👌");
        setformdata({ id: null, include_name: "" });
        fetchdata();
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

      <section
        className="min-div"
        style={{ backgroundColor: "#f0f3f7", padding: "0px 0px" }}
      >
        <div className="container">
          <div className="common-input-form">
            <div className="title">
              {Package?.[0]?.tour_name}
            </div>

            <div className="input-field">
              <div className="input-group full-group common-input">
                <label>Tour Include Data</label>
             
                <textarea className="common-input" placeholder="Enter tour package include data" name="include_name" value={formdata.include_name} onChange={handleChange}  style={{width: '100%', border: '1px solid #ccc', padding: '10px'}}></textarea>
              </div>
            </div>

            <div className="branch_add" >
              <button type="button" className="button" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>

          {include && include.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
              
                    <th>Include Name</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: TourInclude) => (
                      <tr key={item.id}>
                       
                        <td  style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}>{item.include_name}</td>

                        <td>
                          <span
                            onClick={() => handleEdit(item)}
                            className="trash_btn"
                          >
                            <i className="fa-regular fa-pen-to-square" />
                          </span>{" "}
                          ||{" "}
                          <span
                            onClick={() => handleDelete(item.id)}
                            className="trash_btn"
                          >
                            <i className="fa fa-trash" />
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              <div className="pagi-btn">
                <button onClick={handlePrevPage}>
                  {currentPage}
                </button>

                <span>To</span>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPage}
                >
                  {currentPage === totalPage
                    ? currentPage
                    : currentPage + 1}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};