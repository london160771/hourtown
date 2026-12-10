export default function YearSelect({ years, year, onYear }) {
  if (years.length < 2) return null;
  return (
    <label className="year-select">
      <span>Year</span>
      <select value={year} onChange={(e) => onYear(Number(e.target.value))}>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </label>
  );
}
