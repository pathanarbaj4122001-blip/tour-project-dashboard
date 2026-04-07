import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useDelete } from "../../customHook/useDelete";
import { usePagination } from "../../customHook/usePagination";
import { useFetch } from "../../customHook/useFetch";

interface ApiField {
  id: number;
  provider_id: number;
  field_label: string;
  field_name: string;
  field_type: string;
  is_required: boolean;
}

interface Provider {
  id: number;
  name: string;
}

interface FormDataType {
  id: number | null;
  provider_id: number;
  field_label: string;
  field_name: string;
  field_type: string;
  is_required: boolean;
}

export const ApiFieldPage = () => {
  const [deleteId, setDeleteId] = useState<number | null>(null);


  const [fieldData, fetchFields, setFieldData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/api_fields`
  );

  const [providerData] = useFetch(
    `${import.meta.env.VITE_API_BASE_URL}/api_provider`
  );

  const providers = providerData as Provider[] | null;

  const [success, errormsg, DeleteField] = useDelete(
    `${import.meta.env.VITE_API_BASE_URL}/api_fields`
  );

  const field = fieldData as ApiField[] | null;

  const [
    values,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] = usePagination(field ?? [], 5);

  const [formdata, setformdata] = useState<FormDataType>({
    id: null,
    provider_id: 0,
    field_label: "",
    field_name: "",
    field_type: "text",
    is_required: false,
  });

  useEffect(() => {
    if (success && deleteId !== null) {
      toast.success(success);

      const updated = field?.filter((item) => item.id !== deleteId) || [];
      setFieldData(updated);
      setDeleteId(null);
    }

    if (errormsg) toast.error(errormsg);
  }, [success, errormsg]);

  const handleDelete = (id: number) => {
    setDeleteId(id);
    DeleteField(id);
  };

  const handleEdit = (item: ApiField) => {
    setformdata(item);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setformdata((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

 

  const handleSubmit = async () => {
    const isUpdate = !!formdata.id;
    const apiurl = isUpdate ? `${import.meta.env.VITE_API_BASE_URL}/api_fields/${formdata.id}` : `${import.meta.env.VITE_API_BASE_URL}/api_fields`
    const method = isUpdate ? "PUT" : "POST";
    try {
      const res = await fetch(apiurl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formdata),
      });
  
      const json = await res.json();
  
      if (res.ok) {
        toast.success(json.message || "Subscription added successfully 👌");
        setformdata({
          id: null,
          provider_id: 0,
          field_label: "",
          field_name: "",
          field_type: "text",
          is_required: false,
        });
        fetchFields();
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
      <style>
        {`
        .checkbox-group {
  display: flex;
  align-items: center;
  gap: 8px;
  width:100px
}
  
  .checkbox-group input {
   height: 14px;
   margin-bottom: 10px;
}
      .checkbox-group input {
    &:focus {
        border-color: blue !important;
         box-shadow: none; 
    }
}
    

.branch_add {
    
     padding: 0px 0px; 
}
`}
      </style>
      <section className="min-div">
        <div className="container">
          <div className="dashboard-sm">
            <h2 className="title">Admin - Define API Fields</h2>
            <div className="breadcrumb">
              <a href="/">Dashboard</a>
              <a href="/api_field">Api Field</a>
            </div>
          </div>

          <div className="common-input-form">
            <div className="input-field">
              <div className="input-group common-input">
                <label>Provide*</label>
                <select
                  name="provider_id"
                  value={formdata.provider_id}
                  onChange={handleChange}
                >
                  <option value="">---Select Provider---</option>

                  {providers?.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group common-input">
                <label>Field Label*</label>
                <input
                  name="field_label"
                  value={formdata.field_label}
                  onChange={handleChange}
                  placeholder="ex- Mobile Number"
                />
              </div>
            </div>

            <div className="input-field">
              <div className="input-group common-input">
                <label>Field Name*</label>
                <input
                  name="field_name"
                  value={formdata.field_name}
                  onChange={handleChange}
                  placeholder="ex- mobile"

                />
              </div>

              <div className="input-group common-input">
                <label>Field Type*</label>
                <select
                  name="field_type"
                  value={formdata.field_type}
                  onChange={handleChange}
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                  <option value="url">URL</option>
                  <option value="password">Password</option>
                </select>
              </div>
            </div>

            <div className="input-field">
              <div className="input-group common-input">
                <div className="checkbox-group">
                  
                <label>Required</label>
                <input
                    type="checkbox"
                    name="is_required"
                    checked={formdata.is_required}
                    onChange={handleChange}
                  />
                  
                </div>
              </div>

              <div className="branch_add">
                <button type="button" className="button" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            </div>
          </div>

          {field && field.length > 0 && (
            <div className="full_table">
              <table className="tabel_list bg">
                <thead>
                  <tr>
                    <th>Sr</th>
                    <th>Provider</th>
                    <th>Label</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Required</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {values
                    .slice(firstPageOfItem, lastPageOfItem)
                    .map((item: ApiField, ind) => {
                      const providerName =
                        providers?.find((p) => p.id === item.provider_id)
                          ?.name || "-";

                      return (
                        <tr key={item.id}>
                          <td>{firstPageOfItem + ind + 1}</td>

                          <td>{providerName}</td>

                          <td>{item.field_label}</td>

                          <td>{item.field_name}</td>

                          <td>{item.field_type}</td>

                          <td>{item.is_required ? "Yes" : "No"}</td>

                          <td>
                            <span
                              onClick={() => handleEdit(item)}
                              className="trash_btn"
                            >
                               <i className="fa-regular fa-pen-to-square" />
                            </span>
                            ||
                            <span
                              onClick={() => handleDelete(item.id)}
                              className="trash_btn"
                            >
                             <i className="fa fa-trash" />
                            </span>
                          </td>
                        </tr>
                      );
                    })}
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
