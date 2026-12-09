const SaveButton = ({ onSave }) => {
  return (
    <button type="submit" onClick={onSave}>
      Save
    </button>
  );
};

export default SaveButton;
