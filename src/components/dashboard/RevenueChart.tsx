
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ChartData {
  month: string;
  income: number;
  expense: number;
}

interface RevenueChartProps {
  data: ChartData[];
  className?: string;
}

export function RevenueChart({ data, className }: RevenueChartProps) {
  // 1. Calculate scales
  const maxVal = Math.max(...data.map(d => Math.max(d.income, d.expense)), 1000);

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  const totalIncome = data.reduce((acc, curr) => acc + curr.income, 0);
  const totalExpense = data.reduce((acc, curr) => acc + curr.expense, 0);
  const margin = totalIncome - totalExpense;
  const marginPercent = totalIncome > 0 ? ((margin / totalIncome) * 100).toFixed(1) : 0;

  return (
    <div className={cn("bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col h-full", className)}>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-emerald-400" /> Rendimiento Financiero
          </h3>
          <p className="text-xs text-slate-400 mt-1">Comparativo semestral de operación</p>
        </div>
        <div className="text-right">
          <div className={cn("text-sm font-bold flex items-center justify-end gap-1", margin >= 0 ? "text-emerald-400" : "text-red-400")}>
            {margin >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {marginPercent}%
          </div>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Margen Neto</p>
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-1 flex items-end gap-2 sm:gap-4 w-full relative pt-4">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
            <div className="border-t border-slate-300 w-full h-0"></div>
            <div className="border-t border-slate-300 w-full h-0"></div>
            <div className="border-t border-slate-300 w-full h-0"></div>
            <div className="border-t border-slate-300 w-full h-0"></div>
        </div>

        {data.map((item, idx) => {
          const incomeH = Math.max((item.income / maxVal) * 100, 2); 
          const expenseH = Math.max((item.expense / maxVal) * 100, 2);

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
              {/* Tooltip */}
              <div className="opacity-0 group-hover:opacity-100 absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 border border-slate-700 text-white text-[10px] p-2 rounded shadow-lg transition-opacity z-10 whitespace-nowrap pointer-events-none">
                 <div className="font-bold mb-1">{item.month}</div>
                 <div className="text-emerald-300">Ing: ${item.income.toLocaleString()}</div>
                 <div className="text-rose-300">Gas: ${item.expense.toLocaleString()}</div>
              </div>

              {/* Bars */}
              <div className="w-full flex items-end justify-center gap-1 h-[180px]">
                <div 
                    style={{ height: `${incomeH}%` }} 
                    className="w-1/2 max-w-[24px] bg-emerald-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all duration-500 relative"
                />
                <div 
                    style={{ height: `${expenseH}%` }} 
                    className="w-1/2 max-w-[24px] bg-rose-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all duration-500 relative"
                />
              </div>
              
              {/* X-Axis Label */}
              <div className="text-[10px] font-medium text-slate-500 uppercase tracking-tight truncate w-full text-center group-hover:text-slate-300 transition-colors">
                {item.month.slice(0, 3)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-slate-800">
         <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-xs text-slate-400 font-medium">Ingresos <span className="text-slate-500">({formatCurrency(totalIncome)})</span></span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500"></span>
            <span className="text-xs text-slate-400 font-medium">Gastos <span className="text-slate-500">({formatCurrency(totalExpense)})</span></span>
         </div>
      </div>
    </div>
  );
}
