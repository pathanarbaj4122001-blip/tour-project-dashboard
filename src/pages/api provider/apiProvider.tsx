import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";

interface ApiProvider {
  id: number;
  name: string;
}

interface FormDataType {
  id: number | null;
  name: string;
}

export const ApiProviderPage = () => {
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [providerData, fetchdata, setProviderData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/api_provider`
  );

  const [success, errormsg, DeleteProvider] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/api_provider`
  );

  const provider = providerData as ApiProvider[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(provider ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    name: "",
  });

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      setTimeout(() => {
        const updated = provider?.filter((item) => item.id !== deleteId) || [];
        setProviderData(updated);
        setDeleteId(null);
      }, 800);
    }

    if (errormsg) {
      toast.error(errormsg);
    }
  }, [success, errormsg]);

  const handleDelete = (deleteId: number) => {
    setDeleteId(deleteId);
    DeleteProvider(deleteId);
  };

  const handleEdit = (item: ApiProvider) => {
    setformdata({
      id: item.id,
      name: item.name,
    });
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };



  const handleSubmit = async () => {
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate ? `${import.meta.env.VITE_API_BASE_URL}/api_provider/${formdata.id}` : `${import.meta.env.VITE_API_BASE_URL}/api_provider`
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formdata.name,
        }),
      });
  
      const json = await res.json();
  
      if (res.ok) {
        toast.success(json.message || "Subscription added successfully 👌");
        setformdata({ id: null, name: "" });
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

      <section className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <h2 className="title">Admin - Create Api Provider</h2>
            <div className="breadcrumb">
              <a href="/">Dashboard</a>
              <a href="/api_provider">Api provider</a>
            </div>
          </div>

          <div className="common-input-form">
            <div className="input-field">
              <div className="input-group common-input">
                <label>Provider Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formdata.name}
                  onChange={handleChange}
                  placeholder="ex- Paytm"
                />
              </div>
              <div className="branch_add">
                <button type="button" className="button" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            </div>
          </div>

          {provider && provider.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Sr. No</th>
                    <th>Provider Name</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: ApiProvider, ind) => (
                      <tr key={item.id}>
                        <td>{firstPageOfItem + ind + 1}</td>

                    
                        <td
                          style={{
                            whiteSpace: "pre-wrap",
                            textAlign: "start",
                            width: "85%",
                          }}
                        >
                          {item.name}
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
