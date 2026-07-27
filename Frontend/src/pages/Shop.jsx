import { useEffect, useState } from "react";
import { getAllProducts, searchProduct } from "../api/productApi";
import { getActiveCategories } from "../api/categoryApi";
import { getAllBrands } from "../api/brandApi";

import ProductCard from "../components/ProductCard";
import ProductFilter from "../components/ProductFilter";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
    availability: "",
    sort: "",
  });

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchData();
  }, [page, filters]);

  useEffect(() => {
    getCategories();
    getBrands();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await getAllProducts({
        page,
        limit: 12,
        ...filters,
      });

      setProducts(res.data.products);

      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    const res = await getActiveCategories();

    setCategories(res.data.categories);
  };

  const getBrands = async () => {
    const res = await getAllBrands();

    setBrands(res.data.brands);
  };

  const handleSearch = async () => {
    if (!search) {
      fetchData();
      return;
    }

    const res = await searchProduct(search);

    setProducts(res.data.products);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Shop Products</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <button className="btn btn-dark mb-4" onClick={handleSearch}>
        Search
      </button>

      <div className="row">
        <div className="col-md-3">
          <ProductFilter
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            brands={brands}
          />
        </div>

        <div className="col-md-9">
          <div className="row">
            {products.length > 0 ? (
              products.map((product) => (
                <div className="col-lg-4 col-md-6 mb-4" key={product._id}>
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <div className="text-center">
                <h4>No Products Found</h4>
              </div>
            )}
          </div>

          {/* Pagination */}

          <div className="d-flex justify-content-center mt-4">
            <button
              className="btn btn-dark me-2"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span className="btn btn-light">
              {page} / {totalPages}
            </span>

            <button
              className="btn btn-dark ms-2"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
