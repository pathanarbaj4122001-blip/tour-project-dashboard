import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";

interface TourCancellation {
  id: number;
  cancellation_name: string;
}

interface TourPackage {
  id: number;
  tour_name: string;
}

interface FormDataType {
  id: number | null;
  cancellation_name: string;
}

export const TourCancellationPage = () => {
  const { id } = useParams<{ id: string }>();

  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [cancellationData, fetchdata, setCancellationData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_cancellation/${id}`
  );

  const [packageData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package/${id}`
  );

  const [success, errormsg, DeleteCancellation] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/tour_cancellation`
  );

  const cancellation = cancellationData as TourCancellation[] | null;
  const Package = packageData as TourPackage[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(cancellation ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    cancellation_name: "",
  });

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      setTimeout(() => {
        const updated = cancellation?.filter((item) => item.id !== deleteId) || [];
        setCancellationData(updated);
        setDeleteId(null);
      }, 800);
    }

    if (errormsg) {
      toast.error(errormsg);
    }
  }, [success, errormsg]);

  const handleDelete = (deleteId: number) => {
    setDeleteId(deleteId);
    DeleteCancellation(deleteId);
  };

  const handleEdit = (item: TourCancellation) => {
    setformdata({
      id: item.id,
      cancellation_name: item.cancellation_name,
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
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate ? `${import.meta.env.VITE_API_BASE_URL}/tour_cancellation/${formdata.id}` : `${import.meta.env.VITE_API_BASE_URL}/tour_cancellation/${id}`
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          cancellation_name: formdata.cancellation_name,
        }),
      });
  
      const json = await res.json();
  
      if (res.ok) {
        toast.success(json.message);
        setformdata({ id: null, cancellation_name: "" });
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
            <div className="title">{Package?.[0]?.tour_name}</div>

            <div className="input-field">
              <div className="input-group full-group common-input">
                <label>Tour Cancellation Data</label>
            
                <textarea className="common-input" placeholder="Enter tour cancellation..." name="cancellation_name" value={formdata.cancellation_name} onChange={handleChange}  style={{width: '100%', border: '1px solid #ccc', padding: '10px'}}></textarea>
              </div>
            </div>

            <div className="branch_add">
              <button type="button" className="button" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>

          {cancellation && cancellation.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Cancellation Name</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: TourCancellation) => (
                      <tr key={item.id}>
                        <td
                          style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}
                        >
                          {item.cancellation_name}
                        </td>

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
          )}
        </div>
      </section>
    </>
  );
};
