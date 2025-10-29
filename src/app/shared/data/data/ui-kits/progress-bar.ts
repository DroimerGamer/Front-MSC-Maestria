export interface progress {
    title: string;
    dace: string;
    sizeClass: string;
    bar: {
        color: string;
        style: string;
        height: string
    }[]
}

export const largeProgressBars: progress =
{
    title: "Large Progress Bars",
    dace: "Use <code>.lg-progress-bar</code>class to change progress size to small:",
    sizeClass: "lg-progress-bar",
    bar: [
        {
            color: "primary",
            style: "25%",
            height: ""

        },
        {
            color: "secondary",
            style: "50%",
            height: ""

        },
        {
            color: "success",
            style: "75%",
            height: ""

        },
        {
            color: "info",
            style: "100%",
            height: ""
        }
    ],

}

export const basicProgressBars: progress = {
    title: "Basic Progress Bars",
    dace: "Progress components are built with two HTML elements, some CSS to set the width, and a few attributes.",
    sizeClass: "",
    bar: [
        {
            color: " ",
            style: "",
            height: ""

        },
        {
            color: "primary",
            style: "25%",
            height: ""
        },
        {
            color: "secondary",
            style: "50%",
            height: ""
        },
        {
            color: "success",
            style: "75%",
            height: ""
        },
        {
            color: "info",
            style: "100%",
            height: ""
        }
    ],
}

export const customProgressBars : progress = {
    title: "Custom Height Progress Bars",
    dace: "Set a height value on the <code>.progress-bar</code>, so if you change that value the outer <code>.progress </code> will automatically resize accordingly.",
    sizeClass: "",
    bar: [
        {
            color: "primary",
            style: "25%",
            height: "3px"
        },
        {
            color: "secondary",
            style: "50%",
            height: "5px"

        },
        {
            color: "success",
            style: "75%",
            height: "11px"

        },
        {
            color: "info",
            style: "100%",
            height: "19px"
        }
    ]
}


export const smallProgressBars: progress = {
    title: "Small Progress Bars",
    dace: "Use <code>.sm-progress-bar</code>class to change progress size to small:",
    sizeClass: "sm-progress-bar",
    bar: [
        {
            color: "primary",
            style: "25%",
            height: ""
        },
        {
            color: "secondary",
            style: "50%",
            height: ""

        },
        {
            color: "success",
            style: "75%",
            height: ""

        },
        {
            color: "info",
            style: "100%",
            height: ""
        }
    ]
}

export const progressBarsstates: progress = {
    title: "Progress Bars states",
    dace: "Use state utility classes to change the appearance of individual progress bars.",
    sizeClass: "",
    bar: [
        {
            color: "primary",
            style: "25%",
            height: ""
        },
        {
            color: "secondary",
            style: "50%",
            height: ""

        },
        {
            color: "success",
            style: "75%",
            height: ""

        },
        {
            color: "info",
            style: "100%",
            height: ""
        }
    ]
}

export const progressBarsStriped: progress = {
    title: "Progress Bars Striped",
    dace: "Add <code>.progress-bar-striped</code> to any <code>.progress-bar</code> to apply a stripe via CSS gradient over the progress bar’s background color.",
    sizeClass: "",
    bar: [
        {
            color: "primary progress-bar-striped",
            style: "10%",
            height: ""
        },
        {
            color: "secondary progress-bar-striped",
            style: "25%",
            height: ""

        },
        {
            color: "success progress-bar-striped",
            style: "50%",
            height: ""

        },
        {
            color: "info progress-bar-striped",
            style: "75%",
            height: ""
        }
    ]
}   


export const progressBarsAnimated: progress = {
    title: "Progress Bars Animated  ",
    dace: "The striped gradient can also be animated. Add <code>.progress-bar-animated</code> to <code>.progress-bar </code> to animate the stripes right to left via CSS3 animations.",
    sizeClass: "",
    bar: [
        {
            color: "primary progress-bar-animated progress-bar-striped",
            style: "10%",
            height: ""
        },
        {
            color: "secondary progress-bar-animated progress-bar-striped",
            style: "25%",
            height: ""

        },
        {
            color: "success progress-bar-animated progress-bar-striped",
            style: "50%",
            height: ""

        },
        {
            color: "info progress-bar-animated progress-bar-striped",
            style: "75%",
            height: ""
        }
    ]
}




export const multipalBarData = [
    {
        header : 'Multiple bars',
        desc : 'Include multiple progress bars in a progress component if you need.',
        class : 'progress-bar bg',
        data1 : [
            {
                colorClass : 'primary',
                width : '30%',
            },
            {
                colorClass : 'secondary',
                width : '20%',
            },
            {
                colorClass : 'success',
                width : '15%',
            },
        ],
        data2 : [
            {
                colorClass : 'primary',
                width : '10%',
            },
            {
                colorClass : 'secondary',
                width : '10%',
            },
            {
                colorClass : 'success',
                width : '10%',
            },
            {
                colorClass : 'info',
                width : '10%',
            },
            {
                colorClass : 'warning',
                width : '10%',
            },
            {
                colorClass : 'danger',
                width : '10%',
            },
            {
                colorClass : 'primary',
                width : '10%',
            },
            {
                colorClass : 'light',
                width : '10%',
            },
        ]
    }
]





