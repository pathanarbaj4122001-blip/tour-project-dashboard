import { useState, useEffect } from "react";

export function useFetch(url: string) {
  const [data, setData] = useState<any>(undefined);

  const fetchData = async () => {
    try {
      const res = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const json = await res.json();
      setData(json);
    } catch (error: any) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return [data, fetchData, setData] as const;
}