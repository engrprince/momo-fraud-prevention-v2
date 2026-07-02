export function DataTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`}>{renderCell(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderCell(cell: string) {
  const normalized = cell.toLowerCase();
  if (["critical", "high", "medium", "low", "active", "approved", "closed", "rejected"].includes(normalized)) {
    return <span className={`badge ${normalized}`}>{cell}</span>;
  }
  if (normalized.includes("pending") || normalized.includes("query")) {
    return <span className="badge pending">{cell}</span>;
  }
  return cell;
}
