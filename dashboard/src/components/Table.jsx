// Generic table. columns: [{ key, label, render?, mono?, align? }]
export default function Table({ columns, rows, empty = "Nothing here yet." }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-border">
            {columns.map((c) => (
              <th key={c.key} className={`text-label text-faint py-2.5 px-3 font-semibold ${c.align === "right" ? "text-right" : "text-left"}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={columns.length} className="py-6 px-3 text-center text-faint">{empty}</td></tr>
          )}
          {rows.map((row, i) => (
            <tr key={row.id || i} className="border-b border-border/60 hover:bg-surface-2 transition-colors duration-nav">
              {columns.map((c) => (
                <td key={c.key} className={`py-2.5 px-3 ${c.mono ? "font-mono text-[13px]" : ""} ${c.align === "right" ? "text-right" : "text-left"}`}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
