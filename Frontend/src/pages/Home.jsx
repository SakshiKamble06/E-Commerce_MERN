import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";
import { FaLeaf, FaTint, FaBan, FaGift, FaMedal, FaTags, FaBoxOpen } from "react-icons/fa";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";
import StarRating from "../components/StarRating.jsx";
import Loader from "../components/Loader.jsx";
import { resolveImage } from "../utils/format.js";
import { useApp } from "../context/AppContext.jsx";
import bannerSkincare from "../assets/banners/banner-skincare.svg";
import bannerHaircare from "../assets/banners/banner-haircare.svg";
import bannerSubscribe from "../assets/banners/banner-subscribe.svg";
import heroBottle1 from "../assets/hero/hero-bottle-1.png";
import heroJar1 from "../assets/hero/hero-jar-1.png";
import heroBottle2 from "../assets/hero/hero-bottle-2.png";
import heroPump1 from "../assets/hero/hero-pump-1.png";
import heroJar2 from "../assets/hero/hero-jar-2.png";

const TRUST_BADGES = [
  { icon: FaLeaf, label: "Natural Ingredients" },
  { icon: FaTint, label: "Dermatologically Tested" },
  { icon: FaBan, label: "Cruelty Free" },
  { icon: FaLeaf, label: "Paraben Free" },
];

const FEATURE_STRIP = [
  { icon: FaBoxOpen, title: "New Arrivals", desc: "Explore Latest Natural Skincare Products", to: "/products" },
  { icon: FaMedal, title: "Best Sellers", desc: "Loved by Thousands of Happy Customers", to: "/products" },
  { icon: FaTags, title: "Exclusive Offers", desc: "Up to 40% Off on Top Natural Picks", to: "/products" },
  { icon: FaGift, title: "Gift Sets", desc: "Natural Gifts for Every Occasion", to: "/products" },
];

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
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api
      .get("/api/products/getAllProducts", { params: { page: 1, limit: 100 } })
      .then(({ data }) => setAllProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    api
      .get("/api/reviews/getRecentReviews", { params: { limit: 8 } })
      .then(({ data }) => setReviews(data.reviews || []))
      .catch(() => setReviews([]));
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

  const bestSellers = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))
      .slice(0, 10);
  }, [allProducts]);

  const categoryRails = useMemo(() => {
    return categories
      .map((cat) => ({
        category: cat,
        products: allProducts.filter((p) => (p.category_id?._id || p.category_id) === cat._id).slice(0, 6),
      }))
      .filter((rail) => rail.products.length > 0)
      .slice(0, 3);
  }, [categories, allProducts]);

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
    <div style={{ backgroundColor: "var(--cream)" }}>
      {/* PureGlow hero banner */}
      <section className="pureglow-hero">
        <Container fluid="xl" className="px-3 px-md-5 py-4 py-md-5">
          <Row className="align-items-center g-4">
            <Col md={6} className="order-2 order-md-1">
              <span className="hero-tagline">
                <FaLeaf className="me-2" />
                Nature Made. Skin Loved.
              </span>
              <h1 className="hero-heading">
                Pure Ingredients.<br />
                Visible <span className="text-price">Glow.</span>
              </h1>
              <p className="text-muted mb-4" style={{ maxWidth: "440px" }}>
                Discover the goodness of nature with PureGlow. Safe, effective &amp; made for your natural glow.
              </p>
              <Link to="/products" className="btn btn-cta rounded-pill px-4 py-2 fw-semibold">
                Shop Now →
              </Link>

              <Row className="g-3 mt-4">
                {TRUST_BADGES.map((badge, i) => (
                  <Col xs={6} sm={3} key={i} className="text-center text-sm-start">
                    <badge.icon className="text-gold mb-1" size={20} />
                    <div className="small fw-semibold text-navy" style={{ fontSize: "11px", letterSpacing: ".3px" }}>
                      {badge.label.toUpperCase()}
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>

            <Col md={6} className="order-1 order-md-2">
              <div className="hero-visual">
                <div className="hero-pedestal">
                  <div className="hero-pedestal-glow" />
                  <div className="hero-pedestal-base" />

                  <img src={heroJar1} alt="" className="hero-shelf-item hero-shelf-side hero-shelf-left" aria-hidden="true" />

                  <div className="hero-shelf-item hero-shelf-center">
                    {heroSlides.length > 0 ? (
                      <Carousel indicators controls interval={4500} pause="hover" className="hero-carousel-split">
                        {heroSlides.map((slide) => (
                          <Carousel.Item key={slide.product._id}>
                            <Link to={`/product/${slide.product._id}`} className="d-block">
                              <img
                                src={resolveImage(slide.product.mainImage)}
                                alt={slide.product.name}
                                className="hero-center-img"
                              />
                            </Link>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    ) : (
                      <img src={heroBottle1} alt="PureGlow natural skincare" className="hero-center-img" />
                    )}
                  </div>

                  <img src={heroPump1} alt="" className="hero-shelf-item hero-shelf-side hero-shelf-right" aria-hidden="true" />
                  <img src={heroJar2} alt="" className="hero-shelf-item hero-shelf-accent hero-shelf-accent-left" aria-hidden="true" />
                  <img src={heroBottle2} alt="" className="hero-shelf-item hero-shelf-accent hero-shelf-accent-right" aria-hidden="true" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        {/* Feature strip */}
        <div className="feature-strip">
          <Container fluid="xl" className="px-3">
            <Row className="g-3 g-md-0">
              {FEATURE_STRIP.map((f, i) => (
                <Col key={i} xs={6} md={3}>
                  <Link to={f.to} className="feature-strip-item">
                    <f.icon size={26} className="text-price flex-shrink-0" />
                    <div>
                      <div className="fw-semibold text-navy" style={{ fontSize: "13px" }}>{f.title}</div>
                      <div className="text-muted" style={{ fontSize: "11px" }}>{f.desc}</div>
                    </div>
                  </Link>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </section>

      <Container fluid="xl" className="px-3 pb-5">
        {/* Category tiles */}
        {categories.length > 0 && (
          <div className="mb-5 mt-4">
            <span className="section-eyebrow">Explore</span>
            <h3 className="font-display fw-bold text-navy mb-1">Shop by Category</h3>
            <div className="divider-swirl mb-3" />
            <Row className="g-3">
              {categories.slice(0, 6).map((cat) => {
                const hoverImg = cat.categoryImages?.[0];
                return (
                  <Col key={cat._id} xs={6} md={4} lg={2}>
                    <Card
                      as={Link}
                      to={`/category/${cat._id}`}
                      className="category-tile category-pill-tile card-shadow border-0 p-3 h-100 text-decoration-none"
                    >
                      <h6 className="fw-semibold text-navy">{cat.categoryName}</h6>
                      <div className="product-thumb my-2 category-hover-swap">
                        <img
                          src={resolveImage(cat.categoryImage)}
                          alt={cat.categoryName}
                          loading="lazy"
                          className="category-img-base"
                          style={{ objectFit: "cover", width: "100%", height: "100%" }}
                        />
                        {hoverImg && (
                          <img
                            src={resolveImage(hoverImg)}
                            alt=""
                            loading="lazy"
                            className="category-img-hover"
                            style={{ objectFit: "cover", width: "100%", height: "100%" }}
                          />
                        )}
                      </div>
                      <span className="text-link small">Shop now</span>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </div>
        )}

        {/* Promo banner strip */}
        <Row className="g-3 mb-5">
          {[
            { img: bannerSkincare, to: "/products" },
            { img: bannerHaircare, to: "/products" },
            { img: bannerSubscribe, to: "/register" },
          ].map((promo, i) => (
            <Col key={i} xs={12} md={4}>
              <Link to={promo.to} className="d-block card-shadow rounded overflow-hidden">
                <img src={promo.img} alt="PureGlow promotion" className="w-100 d-block" />
              </Link>
            </Col>
          ))}
        </Row>

        {/* Category-wise product rails */}
        {categoryRails.map(({ category, products }) => (
          <Card key={category._id} className="card-shadow border-0 p-4 mb-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h4 className="font-display fw-semibold text-navy mb-0">{category.categoryName}</h4>
              <Link to={`/category/${category._id}`} className="text-link small fw-semibold">See all</Link>
            </div>
            <Row className="g-3">
              {products.map((p) => (
                <Col key={p._id} xs={6} sm={4} md={3} xl={2} lg={3}>
                  <ProductCard product={p} />
                </Col>
              ))}
            </Row>
          </Card>
        ))}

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

            {bestSellers.length > 0 && (
              <Card className="card-shadow border-0 p-4 mb-4">
                <h4 className="fw-semibold text-navy mb-3">Best Sellers</h4>
                <Row className="g-3">
                  {bestSellers.map((p) => (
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

        {/* Customer reviews / testimonials */}
        {reviews.length > 0 && (
          <div className="mt-5">
            <span className="section-eyebrow">Testimonials</span>
            <h3 className="font-display fw-bold text-navy mb-1">What Our Customers Say</h3>
            <div className="divider-swirl mb-3" />
            <Row className="g-3">
              {reviews.slice(0, 6).map((r) => (
                <Col key={r._id} xs={12} sm={6} lg={4}>
                  <Card className="review-card card-shadow border-0 p-3 h-100">
                    <StarRating rating={r.rating} size={14} />
                    <p className="small text-secondary mt-2 mb-3 line-clamp-2" style={{ minHeight: "2.6em" }}>
                      "{r.comment}"
                    </p>
                    <div className="d-flex align-items-center gap-2 mt-auto pt-2 border-top">
                      <img
                        src={r.user?.profileImage ? resolveImage(r.user.profileImage) : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                        alt={r.user?.name || "Customer"}
                        width={32}
                        height={32}
                        className="rounded-circle object-fit-contain"
                      />
                      <div className="lh-sm">
                        <div className="fw-semibold text-navy small">{r.user?.name || "Verified Customer"}</div>
                        {r.product?.name && (
                          <div className="text-muted" style={{ fontSize: "11px" }}>on {r.product.name}</div>
                        )}
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Home;
