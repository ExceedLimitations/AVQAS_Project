// ApexCharts implementation with different colors for statistics

let distributionChart = null;
let trendsChart = null;

// Color palette - different colors for different statistics
const colors = {
    primary: '#00AFE0',
    secondary: '#FF6B6B',
    tertiary: '#4ECDC4',
    quaternary: '#FFE66D',
    quinary: '#95E1D3',
    senary: '#F38181'
};

function initUserCharts() {
    if (typeof ApexCharts === 'undefined') {
        setTimeout(initUserCharts, 100);
        return;
    }

    initializeDistributionChart();
    initializeTrendsChart();
}

function initializeDistributionChart() {
    const canvas = document.getElementById('distributionChart');
    if (!canvas) return;

    function loadChartData() {
        // Get only current session measurements
        const currentMeasurements = JSON.parse(localStorage.getItem('userMeasurements') || '[]');
        
        const bins = [0, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15];
        const binLabels = bins.slice(0, -1).map((b, i) => `${b}-${bins[i + 1]}`);
        const counts = new Array(bins.length - 1).fill(0);

        currentMeasurements.forEach(m => {
            const size = parseFloat(m.avgSize || 0);
            for (let i = 0; i < bins.length - 1; i++) {
                if (size >= bins[i] && size < bins[i + 1]) {
                    counts[i]++;
                    break;
                }
            }
        });

        if (distributionChart) {
            distributionChart.updateOptions({
                xaxis: {
                    categories: binLabels
                }
            });
            distributionChart.updateSeries([{
                name: 'Number of Measurements',
                data: counts
            }]);
        }
    }

    if (distributionChart) {
        distributionChart.destroy();
    }

    // Initialize with default data
    const bins = [0, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15];
    const binLabels = bins.slice(0, -1).map((b, i) => `${b}-${bins[i + 1]}`);
    
    const options = {
        series: [{
            name: 'Number of Measurements',
            data: new Array(binLabels.length).fill(0)
        }],
        chart: {
            type: 'bar',
            height: 350,
            toolbar: {
                show: false
            },
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        },
        colors: ['#4ECDC4'],
        plotOptions: {
            bar: {
                borderRadius: 8,
                columnWidth: '80%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: false
        },
        xaxis: {
            categories: binLabels,
            title: {
                text: 'Diameter Size Range (mm)',
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#6B7280'
                }
            },
            labels: {
                style: {
                    fontSize: '11px',
                    fontWeight: 500,
                    colors: '#6B7280'
                }
            },
            axisBorder: {
                show: false
            }
        },
        yaxis: {
            title: {
                text: 'Number of Measurements',
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#6B7280'
                }
            },
            labels: {
                style: {
                    fontSize: '11px',
                    fontWeight: 500,
                    colors: '#6B7280'
                },
                formatter: function(value) {
                    return Math.floor(value);
                }
            }
        },
        grid: {
            borderColor: 'rgba(0, 0, 0, 0.08)',
            strokeDashArray: 0,
            xaxis: {
                lines: {
                    show: false
                }
            }
        },
        tooltip: {
            theme: 'dark',
            style: {
                fontSize: '12px',
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            },
            y: {
                formatter: function(value) {
                    return 'Measurements: ' + value;
                }
            }
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'center',
            fontSize: '12px',
            fontWeight: 600,
            labels: {
                colors: '#374151'
            },
            markers: {
                width: 12,
                height: 12,
                radius: 12
            }
        }
    };

    distributionChart = new ApexCharts(canvas, options);
    distributionChart.render();

    loadChartData();
    setInterval(loadChartData, 1000);
}

function initializeTrendsChart() {
    const canvas = document.getElementById('trendsChart');
    if (!canvas) return;

    if (trendsChart) {
        trendsChart.destroy();
    }

    // Initialize with default labels (numbers only)
    const defaultLabels = Array.from({ length: 10 }, (_, i) => String(i + 1));
    
    const options = {
        series: [
            {
                name: 'Average Size',
                data: new Array(10).fill(0)
            },
            {
                name: 'Min Size',
                data: new Array(10).fill(0)
            },
            {
                name: 'Max Size',
                data: new Array(10).fill(0)
            }
        ],
        chart: {
            type: 'area',
            height: 350,
            toolbar: {
                show: false
            },
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        },
        colors: [colors.primary, colors.secondary, colors.quaternary],
        stroke: {
            curve: 'smooth',
            width: [3.5, 2.5, 2.5]
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                type: 'vertical',
                opacityFrom: 0.5,
                opacityTo: 0.05,
                stops: [0, 100]
            }
        },
        dataLabels: {
            enabled: false
        },
        markers: {
            size: [4, 3, 3],
            strokeWidth: [2.5, 2, 2],
            strokeColors: '#ffffff',
            hover: {
                size: [7, 6, 6],
                sizeOffset: 2
            }
        },
        xaxis: {
            categories: defaultLabels,
            title: {
                text: 'Measurement Number',
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#6B7280'
                }
            },
            labels: {
                style: {
                    fontSize: '11px',
                    fontWeight: 500,
                    colors: '#6B7280'
                }
            }
        },
        yaxis: {
            title: {
                text: 'Diameter Size (mm)',
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#6B7280'
                }
            },
            labels: {
                style: {
                    fontSize: '11px',
                    fontWeight: 500,
                    colors: '#6B7280'
                },
                formatter: function(value) {
                    return value.toFixed(1);
                }
            }
        },
        grid: {
            borderColor: 'rgba(0, 0, 0, 0.08)',
            strokeDashArray: 2,
            xaxis: {
                lines: {
                    show: true
                }
            }
        },
        tooltip: {
            theme: 'dark',
            shared: true,
            intersect: false,
            style: {
                fontSize: '12px',
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            },
            y: {
                formatter: function(value) {
                    return value.toFixed(2);
                }
            }
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'center',
            fontSize: '12px',
            fontWeight: 600,
            labels: {
                colors: '#374151'
            },
            markers: {
                width: 12,
                height: 12,
                radius: 12
            }
        }
    };

    trendsChart = new ApexCharts(canvas, options);
    trendsChart.render();

    function loadChartData() {
        // Get only current session measurements
        const currentMeasurements = JSON.parse(localStorage.getItem('userMeasurements') || '[]');
        
        // Get the measurements for trends (use all current session measurements, up to 20)
        const recent = currentMeasurements.slice(-20);
        let labels = recent.map((m, i) => String(i + 1));
        let avgSizes = recent.map(m => parseFloat(m.avgSize || 0));
        let minSizes = recent.map(m => parseFloat(m.minSize || 0));
        let maxSizes = recent.map(m => parseFloat(m.maxSize || 0));

        if (trendsChart) {
            // If we have less than 20 measurements, pad to show at least 10 points for better visualization
            const minPoints = Math.max(10, recent.length || 1);
            while (labels.length < minPoints) {
                labels.push(String(labels.length + 1));
            }
            while (avgSizes.length < minPoints) {
                avgSizes.push(0);
            }
            while (minSizes.length < minPoints) {
                minSizes.push(0);
            }
            while (maxSizes.length < minPoints) {
                maxSizes.push(0);
            }
            
            // Limit to 20 points max for readability
            const maxPoints = 20;
            trendsChart.updateOptions({
                xaxis: {
                    categories: labels.slice(0, maxPoints)
                }
            });
            trendsChart.updateSeries([
                { name: 'Average Size', data: avgSizes.slice(0, maxPoints) },
                { name: 'Min Size', data: minSizes.slice(0, maxPoints) },
                { name: 'Max Size', data: maxSizes.slice(0, maxPoints) }
            ]);
        }
    }

    loadChartData();
    setInterval(loadChartData, 2000);
    
    // Listen for chart update events
    if (typeof window !== 'undefined') {
        window.addEventListener('chartsUpdate', loadChartData);
    }
}

// Start initialization - wait for everything to load
window.addEventListener('load', function() {
    setTimeout(initUserCharts, 200);
});

if (document.readyState === 'complete') {
    setTimeout(initUserCharts, 200);
}
