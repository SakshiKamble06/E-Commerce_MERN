const ConfirmationModal = ({ show, message, confirm, cancel }) => {
  if (!show) return null;

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-body text-center">
            <h5 className="mb-4">{message}</h5>

            <button className="btn btn-danger me-2" onClick={confirm}>
              Yes
            </button>

            <button className="btn btn-secondary" onClick={cancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
