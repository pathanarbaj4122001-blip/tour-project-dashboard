import { useEffect, useState } from "react";

export function usePagination<T>(array: T[] = [], itemsPerPage: number) {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPage = Math.ceil(array.length / itemsPerPage);
  const lastPageOfItem = currentPage * itemsPerPage;
  const firstPageOfItem = lastPageOfItem - itemsPerPage;

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPage) {
      setCurrentPage(currentPage + 1);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [array.length, itemsPerPage]);

  return [
    array,
    lastPageOfItem,
    firstPageOfItem,
    currentPage,
    totalPage,
    handlePrevPage,
    handleNextPage,
  ] as const;
}