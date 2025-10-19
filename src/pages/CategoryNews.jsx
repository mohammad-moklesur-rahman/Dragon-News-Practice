import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import CategoriesCard from "../components/CategoriesCard";
import ReactPaginate from "react-paginate";

const CategoryNews = () => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 5;

  const { id } = useParams();
  const data = useLoaderData();
  const categoryId = Number(id);

  useEffect(() => {
    if (categoryId === 0) {
      setCategoriesData(data);
    } else if (categoryId === 1) {
      const filteredData = data.filter(
        (catDatas) => catDatas.others.is_today_pick === true
      );
      setCategoriesData(filteredData);
    } else {
      const filteredData = data.filter(
        (catDatas) => catDatas.category_id === categoryId
      );
      setCategoriesData(filteredData);
    }
    setCurrentPage(0);
  }, [data, categoryId]);

  // * Pagination calculations
  const pageCount = Math.ceil(categoriesData.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = categoriesData.slice(startIndex, endIndex);

  const handelPageClick = (event) => {
    setCurrentPage(event.selected);
  };

  return (
    <div>
      <h2 className="text-[20px] font-semibold">
        Dragon <span className="text-secondary">{categoriesData.length}</span>{" "}
        News Found
      </h2>
      <div className="grid grid-cols-1 gap-8 mt-4">
        {currentItems.map((categoryNews) => (
          <CategoriesCard key={categoryNews.id} categoryNews={categoryNews} />
        ))}
      </div>
      <div className="flex justify-center my-8 cursor-pointer">
        <ReactPaginate
          previousLabel={"← Previous"}
          nextLabel={"Next →"}
          breakLabel={"..."}
          onPageChange={handelPageClick}
          pageCount={pageCount}
          forcePage={currentPage}
          containerClassName="flex space-x-2 text-sm"
          pageClassName="px-3 py-1 border rounded hover:bg-secondary/10"
          activeClassName="bg-secondary text-white"
          previousClassName="px-3 py-1 border rounded"
          nextClassName="px-3 py-1 border rounded"
          disabledClassName="opacity-50 cursor-not-allowed"
        />
      </div>
    </div>
  );
};

export default CategoryNews;
