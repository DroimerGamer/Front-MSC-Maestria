export interface commanData {
    name: string,
    price: string,
    svg: string,
    class: string,
    style: string
}



export const commanData2: commanData = {
    name: 'Predicciones',
    price: '90',
    svg: 'assets/svg/general/ia2.svg',
    class: 'progress-gradient-success',
    style: '90%'
}


export const commanData3: commanData = {
    name: 'Electrocardiogramas',
    price: '893',
    svg: 'assets/svg/general/heart-pulse.svg',
    class: 'progress-gradient-primary',
    style: '90%'
}


export const commanData4: commanData = {
    name: 'Pacientes',
    price: '127',
    svg: 'assets/svg/general/a4.svg',
    class: 'progress-gradient-danger',
    style: '90%'
}


export const saleDetails = [
    {
        title: 'Today',
        price: '5698',
        count: '-36%($258)',
        font: 'font-primary',
        icon: 'arrow-down font-primary',
        iconback: 'bg-light-primary'
    },
    {
        title: 'Month',
        price: '654',
        count: '-15%($369) ',
        font: 'font-secondary',
        icon: 'arrow-down font-secondary',
        iconback: 'bg-light-secondary'
    },
    {
        title: 'Week',
        price: '647',
        count: '+65%($69)',
        font: 'font-success',
        icon: 'arrow-up font-success',
        iconback: 'bg-light-success'
    },
    {
        title: 'Year',
        price: '918',
        count: '+90%($54)',
        font: 'font-danger',
        icon: 'arrow-up font-danger',
        iconback: 'bg-light-danger'
    }
]

export const orderDetails = [
    {
        title: 'New Order',
        price: '6981',
        count: '68%',
        arrow: 'arrow-up',
        svg: 'assets/svg/general/new-order.svg',
        font: 'font-primary',
        iconback: 'bg-light-primary'

    },
    {
        title: 'Pending  Order',
        price: '783',
        count: '12%',
        arrow: 'arrow-down',
        svg: 'assets/svg/general/pending-order.svg',
        font: 'font-warning',
        iconback: 'bg-light-secondary'

    },
    {
        title: 'Delivered Order',
        price: '$647',
        count: '50%',
        arrow: 'arrow-up',
        svg: 'assets/svg/general/delevery-order.svg',
        font: 'font-success',
        iconback: 'bg-light-success'

    },
    {
        title: 'Cancelled Order',
        price: '69',
        count: '20%',
        arrow: 'arrow-up',
        svg: 'assets/svg/general/cancel-order.svg',
        font: 'font-danger',
        iconback: 'bg-light-danger',

    },
]

export const recentActivity = [
    {
        title: 'Any desktop publishing pack ages editors.',
        date: '14 July 2022 | 20 hours ago',
        icon: 'clock',
        color: 'bg-primary'
    },
    {
        title: 'Renewed account with this new premium plan.',
        date: '24 Aug 2022 | 2 Days ago',
        icon: 'clock',
        color: 'bg-secondary'
    },
    {
        title: 'Micron to build largest chip factory in US history.',
        date: '25 July 2022 | 20 hours ago',
        icon: 'clock',
        color: 'bg-success'
    },
    {
        title: 'Share A Case Study On One Of Your Customers.',
        date: '12 Sept 2022 | 10 hours ago',
        icon: 'clock',
        color: 'bg-info'
    },
]

export const userInBrowser = [
    {
        browser: 'assets/images/dashboard/chrom.png',
        name: 'Google Chrome',
        daily: '28%',
        weekly: '76%',
        monthly: '36%'
    },
    {
        browser: 'assets/images/dashboard/firefox.png',
        name: 'Mozilla Firefox',
        daily: '28%',
        weekly: '76%',
        monthly: '36%'
    },
    {
        browser: 'assets/images/dashboard/safari.png',
        name: 'Safari (web browser)',
        daily: '28%',
        weekly: '76%',
        monthly: '36%'
    },
    {
        browser: 'assets/images/dashboard/opera.png',
        name: 'Opera (web browser)',
        daily: '28%',
        weekly: '76%',
        monthly: '36%'
    },
]


export const socialMedia = [
    {
        svg: 'assets/images/general-widget/svg-icon/2.svg',
        name: 'Facebook',
        type1: 'Posts',
        post: '6589',
        type2: 'Likes',
        like: '6589',
    },
    {
        svg: 'assets/images/general-widget/svg-icon/3.svg',
        name: 'Twitter',
        type1: 'Posts',
        post: '920',
        type2: 'Likes',
        like: '4K',
    },
    {
        svg: 'assets/images/general-widget/svg-icon/6.svg',
        name: 'Linkedin',
        type1: 'Posts',
        post: '1234',
        type2: 'Likes',
        like: '4369',
    },
    {
        svg: 'assets/images/general-widget/svg-icon/4.svg',
        name: 'Instagram',
        type1: 'Posts',
        post: '369',
        type2: 'Likes',
        like: '3458',
    },
]

export const productCharts = [
    {
        Details: 'Men Casual Shirt.',
        Qty: '10',
        Price: '$4523',
        Status: 'Done',
        bg: 'success'
    },
    {
        Details: 'Rayon Women Regular Top',
        Qty: '20',
        Price: '$6523',
        Status: 'Pending',
        bg: 'warning'
    },
    {
        Details: 'Flower Printed Dress',
        Qty: '40',
        Price: '$2823',
        Status: 'Done',
        bg: 'success'
    },
    {
        Details: 'Polyester Women Dress',
        Qty: '05',
        Price: '$1523',
        Status: 'In process',
        bg: 'info'
    },
    {
        Details: 'Cotton Regular T-Shirt',
        Qty: '08',
        Price: '$2523',
        Status: 'Pending',
        bg: 'warning'
    },
    {
        Details: 'Printed Sleev Dress',
        Qty: '12',
        Price: '$2623',
        Status: 'Pending',
        bg: 'warning'
    },
]

export const employeeStatus = [
    {
        img: 'assets/images/user/4.jpg',
        name: 'Julia Dio',
        online: '(14+ Online)',
        designation: 'Designer',
        bg: 'bg-primary',
        skillLevel: '30%',
        experience: '2 Year',
    },
    {
        img: 'assets/images/user/1.jpg',
        name: 'Holio Mako',
        online: '(250+ Online)',
        designation: 'Developer',
        bg: 'bg-secondary',
        skillLevel: '70%',
        experience: '3 Year',
    },
    {
        img: 'assets/images/user/5.jpg',
        name: 'Mohsib lara',
        online: '(99+ Online)',
        designation: 'Tester',
        bg: 'bg-primary',
        skillLevel: '60%',
        experience: '5 Month',
    },
    {
        img: 'assets/images/user/6.jpg',
        name: 'Hileri Soli ',
        online: '(150+ Online)',
        designation: 'Designer',
        bg: 'bg-secondary',
        skillLevel: '30%',
        experience: '3 Month',
    },
    {
        img: 'assets/images/user/7.jpg',
        name: 'Pusiz bia',
        online: '(14+ Online)',
        designation: 'Designer',
        bg: 'bg-primary',
        skillLevel: '90%',
        experience: '5 Year',
    },
]


export const svg = [
    {
        svg: 'assets/svg/general/cloudrain.svg'
    },
    {
        svg: 'assets/svg/general/cloudrain.svg'
    },
    {
        svg: 'assets/svg/general/cloudrain.svg'
    }

]
