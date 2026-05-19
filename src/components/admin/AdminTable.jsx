export const AdminTable = ({
  columns,
  rows,
  emptyText = "No records found.",
}) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/55">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-slate-300">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-white/10 transition hover:bg-white/5"
                >
                  {columns.map((column) => (
                    <td
                      key={`${row.id}-${column.key}`}
                      className="px-4 py-3 text-slate-200"
                    >
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
