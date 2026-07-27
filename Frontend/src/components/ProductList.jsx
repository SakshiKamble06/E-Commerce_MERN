import ProductCard from "./ProductCard";
import Loader from "../components/Loader";

const ProductList = ({ products = [], loading = false }) => {
  if (loading) {
    return <Loader />;
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>No Products Found</h4>
        <p className="text-muted">Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <div key={product._id} className="col-lg-3 col-md-4 col-sm-6">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
