import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../../customHook/useDelete";
import { usePagination } from "../../../customHook/usePagination";
import { useFetch } from "../../../customHook/useFetch";

interface TourTermCondition {
  id: number;
  term_condition: string;
}

interface TourPackage {
  id: number;
  tour_name: string;
}

interface FormDataType {
  id: number | null;
  term_condition: string;
}

export const TourTermConditionPage = () => {
  const { id } = useParams<{ id: string }>();

  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [termData, fetchdata, setTermData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_term_condition/${id}`
  );

  const [packageData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/tour_package/${id}`
  );

  const [success, errormsg, DeleteTerm] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/tour_term_condition`
  );

  const term = termData as TourTermCondition[] | null;
  const Package = packageData as TourPackage[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(term ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    term_condition: "",
  });

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      setTimeout(() => {
        const updated = term?.filter((item) => item.id !== deleteId) || [];
        setTermData(updated);
        setDeleteId(null);
      }, 800);
    }

    if (errormsg) {
      toast.error(errormsg);
    }
  }, [success, errormsg]);

  const handleDelete = (deleteId: number) => {
    setDeleteId(deleteId);
    DeleteTerm(deleteId);
  };

  const handleEdit = (item: TourTermCondition) => {
    setformdata({
      id: item.id,
      term_condition: item.term_condition,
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
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate
      ? `${import.meta.env.VITE_API_BASE_URL}/tour_term_condition/${
          formdata.id
        }`
      : `${import.meta.env.VITE_API_BASE_URL}/tour_term_condition/${id}`;
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          term_condition: formdata.term_condition,
        }),
      });

      const json = await res.json();

      if (res.ok) {
        toast.success(json.message || "Term condition added successfully 👌");
        setformdata({ id: null, term_condition: "" });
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
                <label>Tour Term Condition</label>

                <textarea
                  className="common-input"
                  placeholder="Enter term condition..."
                  name="term_condition"
                  value={formdata.term_condition}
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

          {term && term.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Term Condition Name</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: TourTermCondition) => (
                      <tr key={item.id}>
                        <td
                          style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}
                        >
                          {item.term_condition}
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
