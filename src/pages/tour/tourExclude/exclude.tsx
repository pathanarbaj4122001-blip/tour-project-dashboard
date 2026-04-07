import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";

interface TourExclude {
  id: number;
  exclude_name: string;
}

interface TourPackage {
  id: number;
  tour_name: string;
}

interface FormDataType {
  id: number | null;
  exclude_name: string;
}

export const TourExcludePage = () => {
  const { id } = useParams<{ id: string }>();

  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [excludeData, fetchdata, setExcludeData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_exclude/${id}`
  );

  const [packageData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package/${id}`
  );

  const [success, errormsg, DeleteExclude] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/tour_exclude`
  );

  const exclude = excludeData as TourExclude[] | null;
  const Package = packageData as TourPackage[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(exclude ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    exclude_name: "",
  });

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      setTimeout(() => {
        const updated = exclude?.filter((item) => item.id !== deleteId) || [];
        setExcludeData(updated);
        setDeleteId(null);
      }, 800);
    }

    if (errormsg) {
      toast.error(errormsg);
    }
  }, [success, errormsg]);

  const handleDelete = (deleteId: number) => {
    setDeleteId(deleteId);
    DeleteExclude(deleteId);
  };

  const handleEdit = (item: TourExclude) => {
    setformdata({
      id: item.id,
      exclude_name: item.exclude_name,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!id) return;
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate
      ? `${import.meta.env.VITE_API_BASE_URL}/tour_exclude/${formdata.id}`
      : `${import.meta.env.VITE_API_BASE_URL}/tour_exclude/${id}`;
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          exclude_name: formdata.exclude_name,
        }),
      });

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Exclude data added successfully 👌");
        setformdata({ id: null, exclude_name: "" });
        fetchdata();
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

      <section
        className="min-div"
        style={{ backgroundColor: "#f0f3f7", padding: "0px 0px" }}
      >
        <div className="container">
          <div className="common-input-form">
            <div className="title">{Package?.[0]?.tour_name}</div>

            <div className="input-field">
              <div className="input-group full-group common-input">
                <label>Tour Exclude Data</label>

                <textarea
                  className="common-input"
                  placeholder="Enter tour package exclude data"
                  name="exclude_name"
                  value={formdata.exclude_name}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                ></textarea>
              </div>
            </div>

            <div className="branch_add">
              <button type="button" className="button" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>

          {exclude && exclude.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Exclude Name</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: TourExclude) => (
                      <tr key={item.id}>
                        <td
                          style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}
                        >
                          {item.exclude_name}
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
