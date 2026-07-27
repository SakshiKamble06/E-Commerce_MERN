import { FaTrash } from "react-icons/fa";

const CartItem = ({ item, increase, decrease, remove }) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body d-flex align-items-center">
        <img
          src={`http://localhost:5000${item.product_id.mainImage}`}
          width="100"
          height="100"
          className="rounded"
          alt={item.product_id.name}
        />

        <div className="ms-3 flex-grow-1">
          <h5>{item.product_id.name}</h5>

          <p className="mb-2">₹{item.product_id.price}</p>

          <button className="btn btn-sm btn-dark" onClick={decrease}>
            -
          </button>

          <span className="mx-3">{item.quantity}</span>

          <button className="btn btn-sm btn-dark" onClick={increase}>
            +
          </button>
        </div>

        <button className="btn btn-danger" onClick={remove}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
