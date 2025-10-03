import React, { useEffect, useRef } from 'react';
import { ChartData } from '../types';

// Chart.js is loaded from a CDN in index.html, so we can use its global
declare const Chart: any;

interface InteractiveChartProps {
  chartData: ChartData;
}

export const InteractiveChart: React.FC<InteractiveChartProps> = ({ chartData }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Destroy previous chart instance if it exists
    if (chartRef.current) {
      chartRef.current.destroy();
    }
    
    // Default options to make it look clean and professional
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: '#e2e8f0', // slate-200
          },
          ticks: {
            color: '#475569', // slate-600
            font: {
              size: 12, // Ensure tick labels are readable
            }
          },
        },
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: '#475569', // slate-600
             font: {
              size: 12, // Ensure tick labels are readable
            }
          },
        },
      },
      plugins: {
        legend: {
          position: 'top' as const,
          align: 'start' as const, // Aligns legend items to the left, preventing crowding
          labels: {
             color: '#334155', // slate-700 for better contrast
             boxWidth: 16,
             padding: 20, // Adds space between legend items
             font: {
                size: 12, // Ensure legend text is readable
             }
          }
        },
        tooltip: {
          backgroundColor: '#1e293b', // slate-800
          titleColor: '#f8fafc', // slate-50
          bodyColor: '#cbd5e1', // slate-300
          padding: 10,
          cornerRadius: 4,
          boxPadding: 4,
          titleFont: {
            size: 14,
          },
          bodyFont: {
            size: 12,
          },
        },
      },
    };

    chartRef.current = new Chart(ctx, {
      type: chartData.type,
      data: {
        labels: chartData.labels,
        datasets: chartData.datasets.map((dataset: any) => ({
            ...dataset,
            // Provide default colors if AI doesn't
            borderColor: dataset.borderColor || '#0070D2',
            backgroundColor: dataset.backgroundColor || (chartData.type === 'bar' ? '#00A1E0' : 'transparent'),
            borderWidth: dataset.borderWidth || 2,
            tension: chartData.type === 'line' ? 0.4 : 0, // for curved lines
            fill: chartData.type === 'line' ? true : false,
        })),
      },
      options: options,
    });
    
    // Cleanup function to destroy chart on component unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [chartData]);

  return (
    <div className="relative w-full h-64 sm:h-80">
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};