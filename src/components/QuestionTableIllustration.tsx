import React from 'react';
import { QuestionTable } from '../types';
import { Table } from 'lucide-react';

interface QuestionTableIllustrationProps {
  table?: QuestionTable;
  className?: string;
}

export const QuestionTableIllustration: React.FC<QuestionTableIllustrationProps> = ({
  table,
  className = ''
}) => {
  if (!table || !Array.isArray(table.headers) || table.headers.length === 0) {
    return null;
  }

  return (
    <div
      className={`my-3 overflow-hidden rounded border-3 border-[#2b2b2b] bg-[#fbf9f4] shadow-[0_3px_0_#181a1f] ${className}`}
    >
      {/* Table Title Banner */}
      <div className="flex items-center gap-2 border-b-2 border-[#2b2b2b] bg-[#242830] px-3.5 py-2 text-white">
        <Table className="h-4 w-4 text-[#ffd84d]" />
        <span className="font-pixel text-xs tracking-wider text-[#ffd84d]">
          {table.title || 'TABEL DATA ILUSTRASI'}
        </span>
      </div>

      {/* Responsive Table Grid */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b-2 border-[#8c8577] bg-[#ece7db] font-bold text-[#1f2937]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="border-r border-[#8c8577] px-3.5 py-2.5 last:border-r-0 font-pixel text-[11px] text-[#111827]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d5cfc0]">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f5f2e9]'}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="border-r border-[#e0dbce] px-3.5 py-2.5 text-[#1f2937] last:border-r-0 font-medium leading-relaxed"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
