const ProductFilter = ({ filters, setFilters, categories, brands }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="card shadow-sm p-3">
      <h5 className="mb-3">Filter Products</h5>

      <div className="mb-3">
        <label>Category</label>
        <select
          className="form-select"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="">All Categories</option>
          {categories?.map((item) => (
            <option key={item._id} value={item._id}>
              {item.categoryName}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label>Brand</label>
        <select
          className="form-select"
          name="brand"
          value={filters.brand}
          onChange={handleChange}
        >
          <option value="">All Brands</option>
          {brands?.map((item) => (
            <option key={item._id} value={item._id}>
              {item.brandName}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label>Minimum Price</label>
        <input
          type="number"
          className="form-control"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label>Maximum Price</label>
        <input
          type="number"
          className="form-control"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label>Rating</label>
        <select
          className="form-select"
          name="rating"
          value={filters.rating}
          onChange={handleChange}
        >
          <option value="">All Ratings</option>
          <option value="5">5 Star</option>
          <option value="4">4 Star & Above</option>
          <option value="3">3 Star & Above</option>
        </select>
      </div>

      <div className="mb-3">
        <label>Availability</label>
        <select
          className="form-select"
          name="availability"
          value={filters.availability}
          onChange={handleChange}
        >
          <option value="">All</option>
          <option value="true">Available</option>
          <option value="false">Out of Stock</option>
        </select>
      </div>

      <div>
        <label>Sort By</label>
        <select
          className="form-select"
          name="sort"
          value={filters.sort}
          onChange={handleChange}
        >
          <option value="">Default</option>
          <option value="low">Price Low To High</option>
          <option value="high">Price High To Low</option>
          <option value="latest">Latest</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilter;
