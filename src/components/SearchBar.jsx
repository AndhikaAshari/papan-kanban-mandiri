// src/components/SearchBar.jsx
function SearchBar({ keyword, onKeywordChange }) {
  return (
    <div className="baris" style={{ marginBottom: "14px" }}>
      <input className="input" type="text" placeholder="Cari tugas berdasarkan judul..." value={keyword} onChange={(e) => onKeywordChange(e.target.value)} />
      {keyword !== "" && (
        <button type="button" className="tombol tombol-filter" onClick={() => onKeywordChange("")}>
          Reset
        </button>
      )}
    </div>
  );
}

export default SearchBar;
