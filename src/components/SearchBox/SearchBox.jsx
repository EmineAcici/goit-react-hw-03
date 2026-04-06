import css from "./SearchBox.module.css"

const SearchBox = ({ value, onFilter }) => {
  return (
    <div className={css.searchBox}>
      <label className={css.searchLabel}>
        Find contacts by your name
        <input type="text" value={value} onChange={(e) => onFilter(e.target.value)} />
      </label>
    </div>
  );
};

export default SearchBox;
