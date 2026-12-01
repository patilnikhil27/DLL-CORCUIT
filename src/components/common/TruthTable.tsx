import React from 'react';

interface TruthTableColumn {
  key: string;
  label: string;
  isOutput?: boolean;
}

interface TruthTableProps {
  columns: TruthTableColumn[];
  rows: Record<string, number | string>[];
  activeInputs?: Record<string, number | string>;
  title?: string;
}

export const TruthTable: React.FC<TruthTableProps> = ({
  columns,
  rows,
  activeInputs,
  title,
}) => {
  return (
    <div className="overflow-x-auto w-full bg-slate-900/80 rounded-xl border border-slate-700/80 shadow-md">
      {title && (
        <div className="px-4 py-2.5 bg-slate-800/90 border-b border-slate-700 text-xs font-bold text-slate-300 uppercase tracking-wider">
          {title}
        </div>
      )}
      <table className="w-full text-center text-sm border-collapse">
        <thead>
          <tr className="bg-slate-800/50 text-slate-300 border-b border-slate-700">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`py-2 px-3 font-semibold ${
                  col.isOutput ? 'text-cyan-400 bg-cyan-950/20' : ''
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 font-mono">
          {rows.map((row, idx) => {
            // Check if current row matches active inputs
            const isActive =
              activeInputs &&
              Object.entries(activeInputs).every(
                ([k, v]) => row[k] === v || Number(row[k]) === Number(v)
              );

            return (
              <tr
                key={idx}
                className={`transition-colors duration-150 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-200 font-bold border-l-4 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-800/30'
                }`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`py-2 px-3 ${
                      col.isOutput
                        ? isActive
                          ? 'text-cyan-300'
                          : 'text-cyan-400/90 font-medium'
                        : ''
                    }`}
                  >
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
