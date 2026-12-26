'use client';

import GridContainer from '@/components/GridContainer';
import { Line } from 'react-chartjs-2';

const graphConfig = {
    hoverBackgroundColor: 'rgba(22, 163, 74, 0.9)',
    borderColor: 'rgba(22, 163, 74, 1)',
    pointBackgroundColor: '#ffffff',
    pointBorderColor: 'rgba(22, 163, 74, 1)',
    pointHoverBackgroundColor: 'rgba(22, 163, 74, 1)',
    borderWidth: 2,
    label: 'Commits',
    tension: 0.3,
    fill: true,
    backgroundColor: context => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 250);
        gradient.addColorStop(0, 'rgba(34, 197, 94, 0.35)');
        gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
        return gradient;
    },
};

const graphOptions = {
    maintainAspectRatio: false,
    interaction: {
        mode: 'index',
        intersect: false,
    },
    scales: {
        x: {
            ticks: { color: '#475569' },
            grid: { color: 'rgba(148, 163, 184, 0.15)' },
        },
        y: {
            ticks: { color: '#475569' },
            grid: { color: 'rgba(148, 163, 184, 0.25)' },
        },
    },
};

const titleOptions = text => ({
    display: true,
    text,
    color: '#14532d',
    font: { size: 14, weight: 'bold' },
});

const ActivityGraph = ({ activity }) => {
    const monthlyActivity = activity.reduce((acc, curr) => {
        const month = new Date(curr.date).toLocaleString('default', { month: 'short', year: '2-digit' });
        if (!acc[month]) acc[month] = 0;
        acc[month] += curr.contributionCount;
        return acc;
    }, []);

    const weekDaysActivity = activity.reduce((acc, curr) => {
        const day = new Date(curr.date).toLocaleString('default', { weekday: 'long' });
        if (!acc[day]) acc[day] = 0;
        acc[day] += curr.contributionCount;
        return acc;
    }, []);

    const lastMonthActivity = activity.slice(-30).reduce((acc, curr) => {
        const day = new Date(curr.date).toLocaleString('default', { month: 'short', day: '2-digit' });
        if (!acc[day]) acc[day] = 0;
        acc[day] += curr.contributionCount;
        return acc;
    }, []);

    return (
        <GridContainer
            name="Activity Graph"
            className={'grid-cols-1 gap-x-10 md:grid-cols-2 [&>div]:h-60 [&>div]:md:h-72'}
        >
            <div>
                <Line
                    options={{
                        ...graphOptions,
                        plugins: {
                            title: titleOptions('Monthly Activity (1 year)'),
                        },
                    }}
                    data={{
                        labels: Object.keys(monthlyActivity),
                        datasets: [
                            {
                                data: Object.values(monthlyActivity),
                                ...graphConfig,
                            },
                        ],
                    }}
                />
            </div>
            <div>
                <Line
                    options={{
                        ...graphOptions,
                        plugins: {
                            title: titleOptions('Weekly Frequency (1 year)'),
                        },
                    }}
                    data={{
                        labels: Object.keys(weekDaysActivity),
                        datasets: [
                            {
                                data: Object.values(weekDaysActivity),
                                ...graphConfig,
                            },
                        ],
                    }}
                />
            </div>
            <div className="col-span-full md:mt-8">
                <Line
                    options={{
                        ...graphOptions,
                        plugins: {
                            title: titleOptions('Last 30 days'),
                        },
                    }}
                    data={{
                        labels: Object.keys(lastMonthActivity),
                        datasets: [
                            {
                                data: Object.values(lastMonthActivity),
                                ...graphConfig,
                            },
                        ],
                    }}
                />
            </div>
        </GridContainer>
    );
};

export default ActivityGraph;