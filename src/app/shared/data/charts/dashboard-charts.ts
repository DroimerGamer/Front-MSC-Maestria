import {
  ApexAnnotations,
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexFill,
  ApexGrid,
  ApexLegend,
  ApexMarkers,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive,
  ApexStroke,
  ApexTheme,
  ApexTitleSubtitle,
  ApexXAxis,
  ApexYAxis,
} from "ng-apexcharts";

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

export interface Media {
  color: string[];
  dropshadowColor: string;
  radialYseries: number[];
}

let primary_color = localStorage.getItem("primary_color") || "#3e5fce";
let secondary_color = localStorage.getItem("secondary_color") || "#ffce00";

export let splineArea1: ChartOptions | any = {
  series: [
    {
      name: "This Month ",
      data: [150, 170, 230, 190, 200, 110, 300, 110, 220, 130, 110],
    },
    {
      name: "This Month",
      data: [150, 230, 200, 160, 230, 240, 160, 260, 280, 120, 110],
    },
  ],
  chart: {
    height: 223,
    type: "line",
    zoom: {
      enabled: false,
    },
    toolbar: {
      show: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: [4, 3],
    curve: "smooth",
    dashArray: [0, 8],
  },
  colors: [primary_color, secondary_color],
  markers: {
    size: 0,
    colors: ["#fff"],
    strokeColor: primary_color,
    strokeWidth: 0,
  },
  xaxis: {
    categories: [
      "0",
      "10",
      "20",
      "30",
      "40",
      "50",
      "60",
      "70",
      "80",
      "90",
      "100",
    ],
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: [
    {
      labels: {
        formatter: function (value: string) {
          return value + "k";
        },
      },
      max: 300,
      min: 100,
      tickAmount: 2,
    },
  ],
  responsive: [
    {
      breakpoint: 1470,
      options: {
        xaxis: {
          offsetY: 20,
        },
      },
    },
  ],
  grid: {
    borderColor: "#f1f1f1",
  },
};

export let selling: ChartOptions | any = {
  series: [
    {
      name: "Selling",
      data: [25, 70, 50, 70, 55, 25, 40, 50],
    },
    {
      name: "Selling",
      data: [-30, -15, -40, -70, -50, -60, -25, -70],
    },
  ],
  chart: {
    type: "bar",
    height: 370,
    stacked: true,
    toolbar: {
      show: false,
    },
  },
  colors: [primary_color, secondary_color],
  plotOptions: {
    bar: {
      horizontal: true,
      barHeight: "20%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
  },
  stroke: {
    curve: "smooth",
  },
  grid: {
    show: true,
    borderColor: "#f0f0f0",
    xaxis: {
      lines: {
        show: true,
      },
    },
    yaxis: {
      lines: {
        show: false,
      },
    },
  },
  yaxis: {
    labels: {
      show: false,
    },
  },
  xaxis: {
    min: -99,
    max: 99,
    tickAmount: 8,
    labels: {
      formatter: function (val: number) {
        return Math.abs(Math.round(val)) + "k";
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  responsive: [
    {
      breakpoint: 1741,
      options: {
        chart: {
          height: 275,
        },
      },
    },
    {
      breakpoint: 1551,
      options: {
        chart: {
          height: 260,
        },
      },
    },
    {
      breakpoint: 1366,
      options: {
        chart: {
          height: 260,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 280,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 220,
        },
      },
    },
  ],
};

export let profit: ChartOptions | any = {
  chart: {
    height: 370,
    type: "radar",
    toolbar: {
      show: false,
    },
  },
  series: [
    {
      name: "This Month Profit",
      data: [60, 60, 20, 5, 70, 70, 85, 80],
    },
    {
      name: "This Month Profit",
      data: [100, 100, 0, 0, 0, 0, 0, 100],
    },
    {
      name: "This Month Profit",
      data: [0, 0, 0, 100, 100, 100, 0, 0],
    },
  ],
  stroke: {
    width: 0,
    curve: "smooth",
  },
  legend: {
    show: false,
  },
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  grid: {
    borderColor: "#d3dbf4",
  },
  colors: [primary_color],
  markers: {
    size: [4, 0, 0],
    colors: "#fff",
    strokeColor: primary_color,
    strokeWidth: 3,
  },
  yaxis: {
    tickAmount: 6,
    show: false,
  },
  responsive: [
    {
      breakpoint: 1741,
      options: {
        chart: {
          height: 300,
        },
      },
    },
    {
      breakpoint: 1661,
      options: {
        chart: {
          height: 245,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 310,
        },
        xaxis: {
          offsetX: -10,
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: {
          height: 300,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 300,
        },
      },
    },
    {
      breakpoint: 421,
      options: {
        chart: {
          height: 270,
        },
      },
    },
  ],
};

export let earnings: ChartOptions | any = {
  chart: {
    height: 80,
    width: 100,
    type: "bar",
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      endingShape: "rounded",
      columnWidth: "60%",
    },
  },
  grid: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    show: false,
    width: 2,
    colors: ["transparent"],
  },
  series: [
    {
      data: [400, 900, 800, 1000, 700, 1200, 300],
    },
  ],
  xaxis: {
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  yaxis: {
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  fill: {
    opacity: 1,
  },
  tooltip: {
    y: {
      formatter: function (val: any) {
        return "$ " + val + " thousands";
      },
    },
  },
  colors: [primary_color],
  price: "$85,956.23",
  name: "Total Earnings",
  label: "New",
  color: "badge-primary",
};

export let investment: ChartOptions | any = {
  chart: {
    height: 80,
    width: 100,
    type: "bar",
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      endingShape: "rounded",
      columnWidth: "60%",
    },
  },
  grid: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    show: false,
    width: 2,
    colors: ["transparent"],
  },
  series: [
    {
      data: [400, 600, 900, 800, 1000, 1200, 500],
    },
  ],

  xaxis: {
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  yaxis: {
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  fill: {
    opacity: 1,
  },
  tooltip: {
    y: {
      formatter: function (val: any) {
        return "$ " + val + " thousands";
      },
    },
  },
  colors: [secondary_color],
  price: "$30,250.50",
  name: "Total Investment",
  label: "New",
  color: "badge-secondary",
};

export let averageProfit: ChartOptions | any = {
  series: [65],
  labels: [""],
  chart: {
    height: 150,
    type: "radialBar",
    dropShadow: {
      enabled: true,
      top: 3,
      left: 0,
      blur: 10,
      color: [primary_color],
      opacity: 0.35,
    },
  },
  plotOptions: {
    radialBar: {
      hollow: {
        size: "60%",
      },
      track: {
        strokeWidth: "45%",
        opacity: 1,
        margin: 5,
      },
      dataLabels: {
        showOn: "always",
        value: {
          color: primary_color,
          fontSize: "18px",
          show: true,
          offsetY: -8,
        },
      },
    },
  },
  colors: [primary_color],
  stroke: {
    lineCap: "round",
  },
  responsive: [
    {
      breakpoint: 1500,
      options: {
        chart: {
          height: 115,
        },
      },
    },
  ],
  price: "4,05,984K",
  name: "Total Visitors",
  label: "New",
  color: "badge-primary",
};

export let averageVisits: ChartOptions | any = {
  series: [80],
  labels: [""],
  chart: {
    height: 150,
    type: "radialBar",
    dropShadow: {
      enabled: true,
      top: 3,
      left: 0,
      blur: 10,
      color: [secondary_color],
      opacity: 0.35,
    },
  },
  plotOptions: {
    radialBar: {
      hollow: {
        size: "60%",
      },
      track: {
        strokeWidth: "45%",
        opacity: 1,
        margin: 5,
      },
      dataLabels: {
        showOn: "always",
        value: {
          color: secondary_color,
          fontSize: "18px",
          show: true,
          offsetY: -8,
        },
      },
    },
  },
  colors: [secondary_color],
  stroke: {
    lineCap: "round",
  },
  responsive: [
    {
      breakpoint: 1500,
      options: {
        chart: {
          height: 115,
        },
      },
    },
  ],
  price: "2,54,562K",
  name: "Total Users",
  label: "New",
  color: "badge-secondary",
};
