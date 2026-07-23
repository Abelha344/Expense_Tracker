import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import type { SpendingTrendPoint } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { chartTooltipStyle, tickStyle } from './chartTheme';

interface Props {
  data: SpendingTrendPoint[];
}

export function SpendingTrendChart({ data }: Props) {
  const chartData = data.map((point) => ({
    ...point,
    label: format(parseISO(point.date), 'MMM d'),
  }));

  return (
    <section className="panel p-5">
      <div className="panel-header">
        <h2 className="panel-title">Cash Flow Trend</h2>
        <p className="panel-subtitle">Daily income vs expenses over the period</p>
      </div>
      <div className="h-72">
        {chartData.length === 0 ? (
          <div className="chart-empty">No data for the selected period</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fb7185" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#fb7185" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#243044" />
              <XAxis
                dataKey="label"
                tick={tickStyle}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={tickStyle}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={chartTooltipStyle}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Area
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#34d399"
                fill="url(#incomeFill)"
                strokeWidth={2.5}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#fb7185"
                fill="url(#expenseFill)"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
