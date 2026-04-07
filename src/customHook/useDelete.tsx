import { useState } from "react";

/* 🔹 Hook */
export function useDelete(url: string) {
  const [success, setSuccess] = useState<string | null>(null);
  const [errormsg, setErrormsg] = useState<string | null>(null);

  const Delete = async (id: string | number) => {
    const isConfirm = window.confirm("Are you sure you want to delete this?");
    if (!isConfirm) return;

    try {
      const apiurl = await fetch(`${url}/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const res: { message?: string } = await apiurl.json();

      if (apiurl.ok) {
        setSuccess(res.message || "Deleted Successfully");
        setErrormsg(null);
      } else {
        setErrormsg(res.message || "Something went wrong");
        setSuccess(null);
      }

      setTimeout(() => {
        setSuccess(null);
        setErrormsg(null);
      }, 300);
    } catch (error: any) {
      console.log(error.message);
    }
  };

  return [success, errormsg, Delete] as const;
}