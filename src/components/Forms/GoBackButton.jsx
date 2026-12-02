const GoBackButton = ({ onCancel }) => {
  return (
    <button type="button" className="btn btn-go-back" onClick={onCancel}>
      Go back
    </button>
  );
};

export default GoBackButton;
