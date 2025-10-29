export const gridOptions = [
    {
        col: 'col-md-1'
    },
    {
        col: 'col-md-2'
    },
    {
        col: 'col-md-2'
    },
    {
        col: 'col-md-3'
    },
    {
        col: 'col-md-4'
    },
    {
        col: 'col-md-5'
    },
    {
        col: 'col-md-7'
    },
    {
        col: 'col-md-6'
    },
    {
        col: 'col-md-6'
    },
    {
        col: 'col-md-8'
    },
    {
        col: 'col-md-4'
    },
    {
        col: 'col-md-9'
    },
    {
        col: 'col-md-3'
    },
    {
        col: 'col-md-10'
    },
    {
        col: 'col-md-2'
    },
    {
        col: 'col-md-12'
    },
]

export const verticalAlignment = [
    {
        class: 'align-self-start',
        text: 'One of three columns'
    },
    {
        class: 'align-self-center',
        text: 'One of three columns'
    },
    {
        class: 'align-self-end',
        text: 'One of three columns'
    }
]


export const oneColumn = [
    {
        class: 'start',
        data: [
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            }
        ]
    },
    {
        class: 'center',
        data: [
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            }
        ]
    },
    {
        class: 'end',
        data: [
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            },
            {
                title: 'One of three columns'
            }
        ]
    }
]


export const horizontalAlignment = [
    {
        class: 'content-start',
        data: [
            {
                title: 'One of two columns'
            },
            {
                title: 'One of two columns'
            },
        ]
    },
    {
        class: 'content-center',
        data: [
            {
                title: 'One of two columns'
            },
            {
                title: 'One of two columns'
            },
        ]
    },
    {
        class: 'content-end',
        data: [
            {
                title: 'One of two columns'
            },
            {
                title: 'One of two columns'
            },
        ]
    },
    {
        class: 'content-around',
        data: [
            {
                title: 'One of two columns'
            },
            {
                title: 'One of two columns'
            },
        ]
    },
    {
        class: 'content-between',
        data: [
            {
                title: 'One of two columns'
            },
            {
                title: 'One of two columns'
            },
        ]
    }
]


export const nestingColumn = [
    {
        class: 'col-sm-9',
        title: "Level 1: .col-sm-9",
        data: [
            {
                class: 'col-8 col-sm-6',
                title: 'Level 2: .col-8 .col-sm-6',
            },
            {
                class: 'col-4 col-sm-6',
                title: 'Level 2: .col-4 .col-sm-6',
            }
        ]
    },
]


export const order = [
    {
        class: 'col',
        title: 'First, but unordered'
    },
    {
        class: 'col order-12',
        title: 'Second,  but last'
    },
    {
        class: 'col order-1',
        title: 'Third, but first'
    },

]

export const order1 = [
    {
        class: 'col order-last',
        title: 'First,  but last'
    },
    {
        class: 'col',
        title: 'Second, but unordered'
    },
    {
        class: 'col order-first',
        title: 'Third, but first'
    }
]

export const offset1 = [
    {
        class: 'col-md-4',
        title: '.col-md-4'
    },
    {
        class: 'col-md-4 offset-md-4',
        title: '.col-md-4 .offset-md-4'
    },
]
export const offset2 = [
    {
        class: 'col-md-3 offset-md-3',
        title: '.col-md-3 .offset-md-3'
    },
    {
        class: 'col-md-3 offset-md-3',
        title: '.col-md-3 .offset-md-3'
    }
]

export const offset3 = [
    {
        class: 'col-md-6 offset-md-3',
        title: '.col-md-6 .offset-md-3'
    },

]
export const offset4 = [
    {
        class: 'col-sm-5 col-md-6',
        title: '.col-sm-5 .col-md-6'
    },
    {
        class: 'col-sm-5 offset-sm-2 col-md-6 offset-md-0',
        title: '.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0'
    },  
]
export const offset5 = [
    {
        class: 'col-sm-6 col-md-5 col-lg-6',
        title: '.col-sm-6 .col-md-5 .col-lg-6'
    },
    {
        class: 'col-sm-6 col-md-5 offset-md-2 col-lg-6 offset-lg-0',
        title: '.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0'
    },
]