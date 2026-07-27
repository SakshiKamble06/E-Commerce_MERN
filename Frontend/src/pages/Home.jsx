import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import { resolveImage } from "../utils/format.js";
import { useApp } from "../context/AppContext.jsx";

// Titles used for the hero banners — matched against the full catalog
// (not just "featured"/"latest") so every slide is guaranteed to resolve
// to a real product with a real image.
const HERO_PICKS = [
  {
    title: "Argan Hair Oil",
    eyebrow: "Bestselling hair care",
    heading: "Shine that starts at the roots",
    blurb: "Cold-pressed argan oil to nourish and repair, wash after wash.",
  },
  {
    title: "Coconut Body Oil",
    eyebrow: "Body care favorite",
    heading: "Softer skin, naturally",
    blurb: "Deep hydration from a single, honest ingredient.",
  },
  {
    title: "Jojoba Face Oil",
    eyebrow: "Face care essential",
    heading: "Balance, without the shine",
    blurb: "Lightweight, non-greasy, and gentle enough for every skin type.",
  },
  {
    title: "Ocean Breeze Perfume",
    eyebrow: "New in fragrance",
    heading: "A scent that lasts all day",
    blurb: "Fresh, clean, and unmistakably yours.",
  },
];

const Home = () => {
  const { categories } = useApp();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/products/getAllProducts", { params: { page: 1, limit: 100 } })
      .then(({ data }) => setAllProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  const featured = useMemo(() => {
    const flagged = allProducts.filter((p) => p.isFeatured);
    return (flagged.length > 0 ? flagged : allProducts).slice(0, 10);
  }, [allProducts]);

  const latest = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);
  }, [allProducts]);

  const heroSlides = useMemo(() => {
    const matched = HERO_PICKS.map((pick) => {
      const product = allProducts.find((p) => p.name === pick.title);
      return product ? { ...pick, product } : null;
    }).filter(Boolean);

    if (matched.length === 0 && allProducts.length > 0) {
      return allProducts.slice(0, 4).map((product, i) => ({
        ...HERO_PICKS[i % HERO_PICKS.length],
        title: product.name,
        product,
      }));
    }
    return matched;
  }, [allProducts]);

  return (
    <div style={{ backgroundColor: "#eaeded" }}>
      {/* Hero banner carousel */}
      <section className="pb-4">
        {heroSlides.length > 0 ? (
          <Carousel indicators controls fade interval={4500} pause="hover" className="hero-carousel">
            {heroSlides.map((slide) => (
              <Carousel.Item key={slide.product._id}>
                <div
                  className="hero-slide"
                  style={{ backgroundImage: `url(${resolveImage(slide.product.mainImage)})` }}
                >
                  <div className="hero-slide-overlay">
                    <Container fluid="xl" className="px-4 px-md-5 h-100 d-flex align-items-center">
                      <div className="text-white" style={{ maxWidth: "520px" }}>
                        <span className="text-uppercase text-accent fw-semibold small" style={{ letterSpacing: "2px" }}>
                          {slide.eyebrow}
                        </span>
                        <h1 className="display-5 fw-bold my-3">{slide.heading}</h1>
                        <p className="text-light mb-4">{slide.blurb}</p>
                        <Link to={`/product/${slide.product._id}`} className="btn btn-cta rounded-2 px-4 py-2 fw-semibold">
                          Shop {slide.title}
                        </Link>
                      </div>
                    </Container>
                  </div>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        ) : (
          <div className="hero-slide hero-slide-fallback">
            <div className="hero-slide-overlay">
              <Container fluid="xl" className="px-4 px-md-5 h-100 d-flex align-items-center">
                <div className="text-white" style={{ maxWidth: "560px" }}>
                  <span className="text-uppercase text-accent fw-semibold small" style={{ letterSpacing: "2px" }}>
                    Naturally sourced
                  </span>
                  <h1 className="display-5 fw-bold my-3">Skin & hair care, pressed from real ingredients</h1>
                  <p className="text-light mb-4">
                    Cold-pressed oils, botanical serums, and gentle cleansers — no fillers, no shortcuts.
                  </p>
                  <Link to="/products" className="btn btn-cta rounded-2 px-4 py-2 fw-semibold">
                    Shop all products
                  </Link>
                </div>
              </Container>
            </div>
          </div>
        )}
      </section>

      <Container fluid="xl" className="px-3 pb-5">
        {/* Category tiles */}
        {categories.length > 0 && (
          <Row className="g-3 mb-4">
            {categories.slice(0, 4).map((cat) => (
              <Col key={cat._id} xs={6} md={3}>
                <Card as={Link} to={`/category/${cat._id}`} className="category-tile card-shadow border-0 p-3 h-100 text-decoration-none">
                  <h6 className="fw-semibold text-navy">{cat.categoryName}</h6>
                  <div className="product-thumb my-2">
                    <img src={resolveImage(cat.categoryImage)} alt={cat.categoryName} loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                  </div>
                  <span className="text-link small">Shop now</span>
                </Card>
              </Col>
            ))}
          </Row>
        )}

        {loading ? (
          <Loader label="Loading products..." />
        ) : (
          <>
            {featured.length > 0 && (
              <Card className="card-shadow border-0 p-4 mb-4">
                <h4 className="fw-semibold text-navy mb-3">Featured picks</h4>
                <Row className="g-3">
                  {featured.map((p) => (
                    <Col key={p._id} xs={6} sm={4} md={3} xl={2} lg={3}>
                      <ProductCard product={p} />
                    </Col>
                  ))}
                </Row>
              </Card>
            )}

            {latest.length > 0 && (
              <Card className="card-shadow border-0 p-4">
                <h4 className="fw-semibold text-navy mb-3">New arrivals</h4>
                <Row className="g-3">
                  {latest.map((p) => (
                    <Col key={p._id} xs={6} sm={4} md={3} xl={2} lg={3}>
                      <ProductCard product={p} />
                    </Col>
                  ))}
                </Row>
              </Card>
            )}

            {allProducts.length === 0 && (
              <Card className="card-shadow border-0 p-5 text-center text-muted">
                No products yet. Once your catalog is seeded, they'll show up here.
              </Card>
            )}
          </>
        )}
      </Container>
    </div>
  );
};

export default Home;
