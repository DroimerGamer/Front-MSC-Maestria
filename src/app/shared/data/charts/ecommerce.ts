import { ApexAnnotations, ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexLegend, ApexMarkers, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis } from "ng-apexcharts";

export type ChartOptions = {
    series?: ApexAxisChartSeries;
    chart?: ApexChart;
    xaxis?: ApexXAxis;
    stroke?: ApexStroke;
    tooltip?: any;
    dataLabels?: ApexDataLabels;
    yaxis?: ApexYAxis;
    legend?: ApexLegend;
    labels?: string[];
    plotOptions?: ApexPlotOptions;
    fill?: ApexFill;
    responsive?: ApexResponsive[];
    pieseries?: ApexNonAxisChartSeries;
    title?: ApexTitleSubtitle;
    theme?: ApexTheme;
    colors?: string[];
    markers?: ApexMarkers;
    annotations?: ApexAnnotations;
    grid?: ApexGrid;
};

let primary_color = localStorage.getItem('primary_color') || '#3e5fce';

// goal over view start //

export let goalover: ChartOptions | any = {

    series: [{
        name: ' Our Goal ',
        type: 'area',
        data: [50, 40, 48, 47, 50]
    }, {
        name: ' Our Goal ',
        type: 'line',
        data: [40, 50, 35, 42, 45]
    }],
    chart: {
        height: 235,
        type: 'line',
        toolbar: {
            show: false,
        },
    },
    stroke: {
        curve: 'smooth',
        width: [5, 2],
        dashArray: [0, 8]
    },
    fill: {
        type: 'solid',
        opacity: [0.35, 1],
    },
    markers: {
        size: [7, 0],
        colors: ['#fff'],
        strokeColor: primary_color,
        strokeWidth: [4, 0],
    },
    yaxis: {
        show: false,
    },
    grid: {
        borderColor: '#ffffff',
    },
    xaxis: {
        show: false,
        labels: {
            show: false,
        },
        axisTicks: {
            show: false,
        },
    },
    tooltip: {
        shared: true,
        intersect: false,
        y: {
            formatter: function (y: number) {
                if (typeof y !== "undefined") {
                    return y.toFixed(0) + " points";
                }
                return y;
            }
        }
    },
    legend: {
        show: false,
    },
    responsive: [
        {
            breakpoint: 1661,
            options: {
                chart: {
                    height: 255,
                }
            },
        },
        {
            breakpoint: 1441,
            options: {
                chart: {
                    height: 235,
                }
            },
        },
        {
            breakpoint: 1200,
            options: {
                chart: {
                    height: 250,
                }
            },
        }
    ],

    colors: [primary_color]
};
// goal over view end //


// Progress bar one start //
export let Progress: ChartOptions | any = {
    chart: {
        height: 75,
        type: 'bar',
        stacked: true,
        fontFamily: "Rubik,sans-serif",
        sparkline: {
            enabled: true
        }
    },
    plotOptions: {
        bar: {
            horizontal: true,
            barHeight: '5px',
            colors: {
                backgroundBarColors: ['#e2e7f8']
            }
        },
    },
    colors: [primary_color],
    stroke: {
        width: 0,
    },
    fill: {
        colors: [primary_color],
        type: 'gradient',
        opacity: 1,
        gradient: {
            gradientToColors: [primary_color]
        }
    },
    series: [{
        name: 'Internet Explorer',
        data: [80]
    }],
    title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: 'Internet Explorer',
        style: {
            fontWeight: '700',
        },
    },
    subtitle: {
        floating: true,
        align: 'right',
        offsetY: 0,
        text: '56%',
        style: {
            fontSize: '18px'
        }
    },
    tooltip: {
        enabled: false
    },
    xaxis: {
        categories: ['Internet Explorer'],
    },
    yaxis: {
        max: 100
    },

}


// Progress bar one start //
export let chrome: ChartOptions | any = {
    chart: {
        height: 75,
        type: 'bar',
        stacked: true,
        fontFamily: "Rubik,sans-serif",
        sparkline: {
            enabled: true
        }
    },
    plotOptions: {
        bar: {
            horizontal: true,
            barHeight: '5px',
            colors: {
                backgroundBarColors: ['#e2e7f8']
            }
        },
    },
    colors: [primary_color],
    stroke: {
        width: 0,
    },
    fill: {
        colors: [primary_color],
        type: 'gradient',
        opacity: 1,
        gradient: {
            gradientToColors: [primary_color]
        }
    },
    series: [{
        name: 'Google Chrome',
        data: [95]
    }],
    title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: 'Google Chrome',
        style: {
            fontWeight: 'bold',
        },
    },
    subtitle: {
        floating: true,
        align: 'right',
        offsetY: 0,
        text: '95%',
        style: {
            fontSize: '18px'
        }
    },
    tooltip: {
        enabled: false
    },
    xaxis: {
        categories: ['Google Chrome'],
    },
    yaxis: {
        max: 100
    },
}

// Progress bar one start //

export let opera: ChartOptions | any = {


    chart: {
        height: 75,
        type: 'bar',
        stacked: true,
        fontFamily: "Rubik,sans-serif",
        sparkline: {
            enabled: true
        }
    },
    plotOptions: {
        bar: {
            horizontal: true,
            barHeight: '5px',
            colors: {
                backgroundBarColors: ['#e2e7f8']
            }
        },
    },
    colors: [primary_color],
    stroke: {
        width: 0,
    },
    fill: {
        colors: [primary_color],
        type: 'gradient',
        opacity: 1,
        gradient: {
            gradientToColors: [primary_color]
        }
    },
    series: [{
        name: 'opera',
        data: [70]
    }],
    title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: 'Opera',
        style: {
            fontWeight: 'bold',
        },
    },
    subtitle: {
        floating: true,
        align: 'right',
        offsetY: 0,
        text: '70%',
        style: {
            fontSize: '18px'
        }
    },
    tooltip: {
        enabled: false
    },
    xaxis: {
        categories: ['Google Chrome'],
    },
    yaxis: {
        max: 100
    },
}

// Progress bar one end //

export let firefox: ChartOptions | any = {
    chart: {
        height: 75,
        type: 'bar',
        stacked: true,
        fontFamily: "Rubik,sans-serif",
        sparkline: {
            enabled: true
        }
    },
    plotOptions: {
        bar: {
            horizontal: true,
            barHeight: '5pxpx',
            colors: {
                backgroundBarColors: ['#e2e7f8']
            }
        },
    },
    colors: [primary_color],
    stroke: {
        width: 0,
    },
    fill: {
        colors: [primary_color],
        type: 'gradient',
        opacity: 1,
        gradient: {
            gradientToColors: [primary_color]
        }
    },
    series: [{
        name: 'Firefox',
        data: [55]
    }],
    title: {
        floating: true,
        offsetX: -10,
        offsetY: 5,
        text: 'Firefox',
        style: {
            fontWeight: 'bold',
        },
    },
    subtitle: {
        floating: true,
        align: 'right',
        offsetY: 0,
        text: '55%',
        style: {
            fontSize: '18px'
        }
    },
    tooltip: {
        enabled: false
    },
    xaxis: {
        categories: ['Firefox'],
    },
    yaxis: {
        max: 100
    },
}

// total profit start//
export let total: ChartOptions | any = {
    series: [{
        name: 'Total Profit',
        type: 'column',
        data: [20, 20, 40, 30, 60, 50, 35, 25, 50, 45, 55, 60, 20, 45, 20, 20]
    },
    {
        name: 'Total Profit',
        type: 'area',
        data: [50, 50, 45, 55, 50, 60, 56, 58, 50, 65, 60, 50, 60, 52, 55, 55]
    }
    ],
    chart: {
        height: 300,
        type: "bar",
        toolbar: {
            show: false,
        },
    },
    plotOptions: {
        bar: {
            horizontal: false,
            columnWidth: "10px",
            startingShape: "rounded",
            endingShape: "rounded",
        },
    },
    fill: {
        opacity: [1, 0.05],
        gradient: {
            type: "vertical",
            opacityFrom: 0.5,
            opacityTo: 0.1,
            stops: [100, 100, 100]
        }
    },
    stroke: {
        show: false,
    },
    legend: {
        show: false,
    },
    grid: {
        show: false,
        padding: {
            top: -35,
            right: -20,
            bottom: 5,
            left: -35
        },
    },
    dataLabels: {
        enabled: false
    },
    xaxis: {
        axisBorder: {
            show: false
        },
        labels: {
            show: false,
        },
        axisTicks: {
            show: false,
        },
    },
    yaxis: {
        labels: {
            show: false,
        }
    },
    responsive: [
        {
            breakpoint: 1600,
            options: {
                chart: {
                    height: 250
                }
            }
        },
        {
            breakpoint: 1470,
            options: {
                chart: {
                    height: 225
                }
            }
        },
        {
            breakpoint: 1366,
            options: {
                chart: {
                    height: 200
                }
            }
        },
    ],
    colors: [primary_color]
};






