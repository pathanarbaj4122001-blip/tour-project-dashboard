import { useState } from "react";
import type { ChangeEvent } from "react";

export function useApi(initialValues: Record<string, any> = {}) {
  const [values, setValues] = useState<Record<string, any>>(initialValues);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    try {
      const { name, value, files, type, checked } = e.target as HTMLInputElement;

      setValues((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : files ? files[0] : value,
      }));
    } catch (error: any) {
      console.log(error.message);
    }
  };

  return [values, handleChange, setValues] as const;
}