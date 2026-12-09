import addIcon from "../../assets/icons/add.png";

const AddButton = ({ onAdd }) => {
  return (
    <button type="submit" className="btn" id="btn-add" onClick={onAdd}>
      <img src={addIcon} alt="plus icon" width={18} height={18} />
      Add Experience
    </button>
  );
};

export { AddButton, addIcon };
