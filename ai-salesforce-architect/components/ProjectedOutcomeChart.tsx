import React, { useEffect, useRef } from 'react';
import { ProjectedOutcome } from '../types';

declare const Chart: any;

interface ProjectedOutcomeChartProps {
  outcome: ProjectedOutcome;
}

export const ProjectedOutcomeChart: React.FC<ProjectedOutcomeChartProps> = ({ outcome }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  const { beforeValue, afterValue, positiveChangeIsGood } = outcome;
  const change = afterValue - beforeValue;
  const percentageChange = beforeValue !== 0 ? (change / Math.abs(beforeValue)) * 100 : (afterValue > 0 ? 100 : 0);
  
  const isImprovement = positiveChangeIsGood ? change > 0 : change < 0;

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }
    
    const beforeColor = 'rgba(100, 116, 139, 0.7)'; // slate-500
    const afterColor = isImprovement ? 'rgba(34, 197, 94, 0.8)' : 'rgba(239, 68, 68, 0.8)'; // green-500 or red-500
    const afterBorderColor = isImprovement ? 'rgb(22, 163, 74)' : 'rgb(220, 38, 38)';

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Before', 'After'],
        datasets: [{
          data: [outcome.beforeValue, outcome.afterValue],
          backgroundColor: [beforeColor, afterColor],
          borderColor: ['rgb(100, 116, 139)', afterBorderColor],
          borderWidth: 1,
          barPercentage: 0.6,
          categoryPercentage: 0.7,
        }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: false,
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              display: false,
            },
          },
          y: {
            grid: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              display: false,
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [outcome, isImprovement]);

  const changePrefix = percentageChange > 0 ? '+' : '';
  const changeColor = isImprovement ? 'text-green-600' : 'text-red-600';

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
      <h4 className="font-semibold text-slate-800 text-sm">{outcome.metric}</h4>
      <div className="flex-grow flex items-center my-2">
        <div className="w-full h-12">
          <canvas ref={canvasRef}></canvas>
        </div>
      </div>
      <div className="flex justify-between items-baseline text-sm">
        <div className="flex-1">
          <p className="text-xs text-slate-500">Before</p>
          <p className="font-bold text-slate-700 break-words">{outcome.before}</p>
        </div>
        <div className="flex-1">
          <p className="text-xs text-slate-500">After</p>
          <p className="font-bold text-slate-700 break-words">{outcome.after}</p>
        </div>
         <div className="text-right flex-shrink-0 pl-2">
          <p className="text-xs text-slate-500">Change</p>
          <p className={`font-bold text-lg ${changeColor}`}>
            {Math.abs(percentageChange) > 0.1 ? `${changePrefix}${percentageChange.toFixed(0)}%` : 'No Change'}
          </p>
        </div>
      </div>
    </div>
  );
};