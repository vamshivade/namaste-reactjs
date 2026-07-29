import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "./style.css";
import useFetchProducts from "../utils/useFetchProducts";

const PAGE_SIZE = 10;

const Pagination = () => {
  const { products, loading } = useFetchProducts();
  const [currentPage, setCurrentPage] = useState(0);

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  console.log("totalProducts", totalProducts);
  console.log("noOfPages", noOfPages);
  console.log("start", start);
  console.log("end", end);

  const handleSetPage = (page) => {
    console.log(page);
    setCurrentPage(page);
  };

  const handleGoToPrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleGoToNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  if (loading) {
    return <h1>Loading....!!</h1>;
  }

  return !products.length ? (
    <h1>No Products Found</h1>
  ) : (
    <div>
      <h1 className="title">Pagination</h1>
      <div className="pagination-container">
        <>
          <button
            className="page-btn prev"
            onClick={() => handleGoToPrev()}
            disabled={currentPage === 0}
          >
            ◀️
          </button>
          {[...Array(noOfPages).keys()].map((n) => (
            <p
              key={n}
              className={`page-btn ${currentPage === n ? "page-active" : ""}`}
              onClick={() => handleSetPage(n)}
            >
              {n + 1}
            </p>
          ))}
          <button
            className="page-btn next"
            onClick={() => handleGoToNext()}
            disabled={currentPage === noOfPages - 1}
          >
            ▶️
          </button>
        </>
      </div>
      <div className="product-container">
        {products.slice(start, end).map((prod) => (
          <ProductCard key={prod.id} productInfo={prod} />
        ))}
      </div>
    </div>
  );
};

export default Pagination;
