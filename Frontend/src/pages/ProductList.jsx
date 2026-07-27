import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Container, Row, Col, Card, Form } from "react-bootstrap";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import { useApp } from "../context/AppContext.jsx";

const PAGE_SIZE = 12;

const ProductList = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { categories, brands } = useApp();

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("newest");
  const [brandFilter, setBrandFilter] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    setPage(1);

    let request;
    if (categoryId) {
      request = api.get(`/api/products/getProductsByCategory/${categoryId}`);
    } else if (query) {
      request = api.get(`/api/products/search`, { params: { query } });
    } else {
      request = api.get(`/api/products/getAllProducts`, { params: { page: 1, limit: 200 } });
    }

    request
      .then(({ data }) => setAllProducts(data.products || []))
      .catch(() => setAllProducts([]))
      .finally(() => setLoading(false));
  }, [categoryId, query]);

  const currentCategoryName = useMemo(
    () => categories.find((c) => c._id === categoryId)?.categoryName,
    [categories, categoryId]
  );

  const filtered = useMemo(() => {
    let list = [...allProducts];

    if (brandFilter !== "all") {
      list = list.filter((p) => (p.brand_id?._id || p.brand_id) === brandFilter);
    }

    if (sort === "price_low") list.sort((a, b) => a.price - b.price);
    else if (sort === "price_high") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [allProducts, brandFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const title = query ? `Results for "${query}"` : currentCategoryName || "All Products";

  return (
    <Container fluid="xl" className="px-3 py-4">
      <Row className="g-4">
        {/* Filters sidebar */}
        <Col md={3} lg={2}>
          <Card className="card-shadow border-0 p-3">
            <h6 className="fw-semibold text-navy mb-2">Brand</h6>
            <Form>
              <Form.Check
                type="radio"
                id="brand-all"
                label="All brands"
                name="brand"
                checked={brandFilter === "all"}
                onChange={() => setBrandFilter("all")}
                className="mb-2 small"
              />
              {brands.map((b) => (
                <Form.Check
                  key={b._id}
                  type="radio"
                  id={`brand-${b._id}`}
                  label={b.brandName}
                  name="brand"
                  checked={brandFilter === b._id}
                  onChange={() => setBrandFilter(b._id)}
                  className="mb-2 small"
                />
              ))}
            </Form>
          </Card>
        </Col>

        {/* Results */}
        <Col md={9} lg={10}>
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
            <h5 className="fw-semibold text-navy mb-0">
              {title} <span className="text-muted fw-normal small">({filtered.length} results)</span>
            </h5>
            <Form.Select value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: "220px" }} size="sm">
              <option value="newest">Newest</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Avg. Customer Rating</option>
            </Form.Select>
          </div>

          {loading ? (
            <Loader />
          ) : pageItems.length === 0 ? (
            <Card className="card-shadow border-0 p-5 text-center text-muted">
              No products match your filters.
            </Card>
          ) : (
            <Row className="g-3">
              {pageItems.map((p) => (
                <Col key={p._id} xs={6} sm={4} lg={3}>
                  <ProductCard product={p} />
                </Col>
              ))}
            </Row>
          )}

          {totalPages > 1 && (
            <div className="d-flex align-items-center justify-content-center gap-2 mt-4">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`btn btn-sm ${page === i + 1 ? "bg-navy text-white" : "btn-outline-secondary"}`}
                  style={{ width: "34px" }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ProductList;
