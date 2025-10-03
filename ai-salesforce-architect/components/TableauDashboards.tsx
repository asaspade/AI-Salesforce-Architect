import React from 'react';
import { Scorecard, BulletChartData, GanttChartData } from '../types';
import { TrendingUpIcon, TrendingDownIcon, TableauIcon } from './icons';

// A footer to add the "Tableau" branding
const TableauFooter: React.FC = () => (
    <div className="mt-4 flex justify-end items-center gap-1.5 text-xs text-slate-400">
        <TableauIcon className="h-4 w-4" />
        <span>Powered by Tableau</span>
    </div>
);

// Component for Executive Scorecards
export const ExecutiveScorecard: React.FC<{ scorecard: Scorecard }> = ({ scorecard }) => {
    const isPositive = scorecard.isPositiveChange === true;
    const isNegative = scorecard.isPositiveChange === false;
    const ChangeIcon = isPositive ? TrendingUpIcon : TrendingDownIcon;
    const changeColor = isPositive ? 'text-green-600' : 'text-red-600';

    return (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-600 truncate">{scorecard.metric}</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">{scorecard.value}</p>
            {scorecard.change && (
                <div className={`mt-2 flex items-center gap-1 text-sm font-semibold ${changeColor}`}>
                    <ChangeIcon className="h-4 w-4" />
                    <span>{scorecard.change}</span>
                </div>
            )}
        </div>
    );
};

// Component for KPI Bullet Charts
export const KpiBulletChart: React.FC<{ chartData: BulletChartData }> = ({ chartData }) => {
    const { label, actual, target, ranges, unit = '' } = chartData;
    const maxRange = Math.max(...ranges.map(r => r.value), actual, target) * 1.1; // Add padding

    const valueToPercent = (val: number) => (val / maxRange) * 100;

    return (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-baseline">
                <p className="font-semibold text-slate-800">{label}</p>
                <p className="text-sm text-slate-500">
                    <span className="font-bold text-slate-700">{actual}{unit}</span> / {target}{unit}
                </p>
            </div>
            <div className="relative h-8 mt-2">
                {/* Range Bars */}
                <div className="absolute top-0 left-0 w-full h-4 flex rounded overflow-hidden">
                    {ranges.sort((a,b) => a.value - b.value).map((range, index) => {
                        const prevRangeValue = index > 0 ? ranges[index - 1].value : 0;
                        const width = valueToPercent(range.value - prevRangeValue);
                        return <div key={index} style={{ width: `${width}%`, backgroundColor: range.color }} />;
                    })}
                </div>
                {/* Actual Value Bar */}
                <div 
                    className="absolute top-0 left-0 h-4 bg-slate-800 rounded-l"
                    style={{ width: `${valueToPercent(actual)}%` }}
                />
                {/* Target Line */}
                <div 
                    className="absolute top-0 h-4 w-0.5 bg-red-600"
                    style={{ left: `${valueToPercent(target)}%` }}
                />
            </div>
        </div>
    );
};

// Component for Gantt Chart
export const ImplementationGanttChart: React.FC<{ chartData: GanttChartData }> = ({ chartData }) => {
    if (!chartData || !chartData.tasks || chartData.tasks.length === 0) {
        return <p>No timeline data available.</p>;
    }
    
    // Calculate total duration
    const dates = chartData.tasks.flatMap(t => [new Date(t.start), new Date(t.end)]);
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
    const totalDays = (maxDate.getTime() - minDate.getTime()) / (1000 * 3600 * 24) + 1;

    return (
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-lg">
            <h3 className="text-xl font-bold text-slate-900 mb-4">{chartData.title}</h3>
            <div className="space-y-3">
                {chartData.tasks.map(task => {
                    const start = new Date(task.start);
                    const end = new Date(task.end);
                    const offset = (start.getTime() - minDate.getTime()) / (1000 * 3600 * 24);
                    const duration = (end.getTime() - start.getTime()) / (1000 * 3600 * 24) + 1;

                    const left = (offset / totalDays) * 100;
                    const width = (duration / totalDays) * 100;

                    return (
                        <div key={task.id} className="group">
                            <p className="text-sm font-medium text-slate-700 mb-1">{task.name}</p>
                            <div className="relative h-6 bg-slate-200 rounded">
                                <div 
                                    className="absolute h-full bg-salesforce-blue rounded"
                                    style={{ left: `${left}%`, width: `${width}%` }}
                                >
                                    <div className="absolute h-full bg-salesforce-light-blue rounded-l" style={{ width: `${task.progress}%` }}/>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            <TableauFooter />
        </div>
    );
};