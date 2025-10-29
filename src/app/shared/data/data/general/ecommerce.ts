import { ApexAnnotations, ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexLegend, ApexMarkers, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis } from "ng-apexcharts"

export const countrydata = [
    {
        name: 'Ossim keter',
        year: '2023',
        date: '16 Aug',
        product: 'Clothes',
        total: '$1,58,652',
        status: 'Success',
        icon: 'flag-icon-gb'
    }
    ,
    {
        name: 'Venter loren',
        year: '2021',
        date: '21 Sep',
        product: 'Branded Shoes',
        total: '$95,025',
        status: 'Success',
        icon: 'flag-icon-us'
    },
    {
        name: 'Fran Loan',
        year: '2023',
        date: '06 Mar',
        product: 'Electronics',
        total: '$90,155',
        status: 'Success',
        icon: 'flag-icon-za'
    }
]


export const topSellingProduct = [
    {
        percentage: 20,
        img: 'assets/images/dashboard-2/product/2.png',
        title: 'File Jumper Sports Shoes'
    },
    {
        percentage: 28,
        img: 'assets/images/dashboard-2/product/3.png',
        title: 'Adidas Sports Shoes'
    },
    {
        percentage: 42,
        img: 'assets/images/dashboard-2/product/4.png',
        title: 'Puma Green Sports'
    },
    {
        percentage: 41,
        img: 'assets/images/dashboard-2/product/5.png',
        title: 'Grey Nike Air'
    },
]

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
} | undefined;;



