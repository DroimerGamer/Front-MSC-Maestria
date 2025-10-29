export interface colorTheme {
    id?: number;
    class: string;
    link?: boolean;
    title?: string;
    ican?: string;
    strong?: string;
    message?: string;
    bold?: string;
    subTitle?: string;
    description?: string;
    dismisClass?:string;
    descriptionBottom?: string;
}

export const themeColorAlerts: colorTheme[] = [
    {
        class: 'alert-primary',
        link: false,
        title: 'This is a info alert—check it out!'
    },
    {
        class: 'alert-secondary',
        link: false,
        title: 'This is a light alert—check it out!'
    },
    {
        class: 'alert-success',
        link: false,
        title: 'This is a success alert—check it out!'
    },
    {
        class: 'alert-info',
        link: false,
        title: 'This is a info alert—check it out!'
    },
    {
        class: 'alert-warning',
        link: false,
        title: 'This is a warning alert—check it out!'
    },
    {
        class: 'alert-danger',
        link: false,
        title: 'This is a danger alert—check it out!'
    },
    {
        class: 'alert-light',
        link: false,
        title: 'This is a light alert—check it out!'
    },
    {
        class: 'alert-dark',
        link: false,
        title: 'This is a dark alert—check it out!'
    },
]


export const linkcolorinthemecolor: colorTheme[] = [
    {
        class: 'alert-primary',
        link: true,
        title: 'This is a primary alert with'
    },
    {
        class: 'alert-secondary',
        link: true,
        title: 'This is a secondary alert with'
    },
    {
        class: 'alert-success',
        link: true,
        title: 'This is a success alert with'
    },
    {
        class: 'alert-info',
        link: true,
        title: 'This is a info alert with'
    },
    {
        class: 'alert-warning',
        link: true,
        title: 'This is a warning alert with'
    },
    {
        class: 'alert-danger',
        link: true,
        title: 'This is a danger alert with'
    },
    {
        class: 'alert-light',
        link: true,
        title: 'This is a light alert with'
    },
    {
        class: 'alert-dark',
        link: true,
        title: 'This is a light alert with'
    },
]

export const dismissing: colorTheme[] = [
    {
        class: 'alert-primary',
        id: 1,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-secondary',
        id: 2,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-success',
        id: 3,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-info',
        id: 4,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-warning',
        id: 5,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-danger',
        id: 6,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-light',
        id: 7,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        id: 8,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
]

export const dismissing1: colorTheme[] = [
    {
        class: 'alert-primary',
        id: 1,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-secondary',
        id: 2,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-success',
        id: 3,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-info',
        id: 4,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-warning',
        id: 5,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-danger',
        id: 6,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-light',
        id: 7,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        id: 8,
        strong: 'Holy !',
        message: 'You can check in on some of those fields below.',
    },
]

export const dismissingWithIcan: colorTheme[] = [
    {
        class: 'alert-primary',
        id: 1,
        ican: 'clock',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-secondary',
        id: 2,
        ican: 'heart',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-success',
        id: 3,
        ican: 'thumbs-up',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-info',
        id: 4,
        ican: 'help-circle',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-warning',
        id: 5,
        ican: 'bell',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-danger',
        id: 6,
        ican: 'thumbs-down',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-light',
        id: 7,
        ican: 'alert-triangle',
        title: 'You can check in on some of those fields below.'
    },
    {
        class: 'alert-dark',
        id: 8,
        ican: 'alert-circle',
        title: 'You can check in on some of those fields below.'
    },
]

export const lightAlerts: colorTheme[] = [
    {
        class: 'alert-primary',
        title: 'This is a primary alert—check it out!'
    },
    {
        class: 'alert-secondary',
        title: 'This is a secondary alert—check it out!'
    },
    {
        class: 'alert-success',
        title: 'This is a success alert—check it out!'
    },
    {
        class: 'alert-info',
        title: 'This is a info alert—check it out!'
    },
    {
        class: 'alert-warning',
        title: 'This is a warning alert—check it out!'
    },
    {
        class: 'alert-danger',
        title: 'This is a danger alert—check it out!'
    },
    {
        class: 'alert-light',
        title: 'This is a light alert—check it out!'
    },
    {
        class: 'alert-dark',
        title: 'This is a dark alert—check it out!'
    },
]


export const linkcolor: colorTheme[] = [
    {
        class: 'alert-primary',
        title: 'This is a primary alert with'
    },
    {
        class: 'alert-secondary',
        title: 'This is a secondary alert with'
    },
    {
        class: 'alert-success',
        title: 'This is a success alert with'
    },
    {
        class: 'alert-info',
        title: 'This is a info alert with'
    },
    {
        class: 'alert-warning',
        title: 'This is a warning alert with'
    },
    {
        class: 'alert-danger',
        title: 'This is a danger alert with'
    },
    {
        class: 'alert-light',
        title: 'This is a light alert with'
    },
    {
        class: 'alert-dark',
        title: 'This is a dark alert with'
    },
]

export const alertWithIconoutline: colorTheme[] = [
    {
        class: 'alert-primary',
        ican: 'clock',
        title: 'Your time Over after <b>5</b> miniute',
    },
    {
        class: 'alert-secondary',
        ican: 'heart',
        title: 'Oh snap! Change a few things up and submit again.',
    },
    {
        class: 'alert-success',
        ican: 'thumbs-up',
        title: '<b> Well done! </b>You successfully read this important alert message.',
    },
    {
        class: 'alert-info',
        ican: 'help-circle',
        title: '<b>welcome!</b> Start your day with some alerts.',
    },
    {
        class: 'alert-warning',
        ican: 'bell',
        title: '<b> Congratulation! </b>Your Product Added in Like List',
    },
    {
        class: 'alert-danger',
        ican: 'thumbs-down',
        title: 'Your <b> Perfomance </b> is down on this week',
    },
    {
        class: 'alert-light',
        ican: 'alert-triangle',
        title: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        ican: 'alert-circle',
        title: 'You can check in on some of those fields below.',
    },
]


export const additionalContent: colorTheme[] = [
    {
        class: 'alert-primary',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-secondary',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-success',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-danger',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-info',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-light',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
    {
        class: 'alert-dark',
        title: 'Well done!',
        description: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
        descriptionBottom: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.'
    },
]


export const alertWithIconinverse: colorTheme[] = [
    
    {
        class: 'alert-primary',
        ican: 'icon-timer',
        title: 'Your time Over after <b>5</b> miniute',
    },
    {
        class: 'alert-secondary',
        ican: 'icon-heart',
        title: 'Oh snap! Change a few things up and submit again.',
    },
    {
        class: 'alert-success',
        ican: 'icon-thumb-up alert-center',
        title: '<b> Well done! </b>You successfully read this important alert message.',
    },
    {
        class: 'alert-info',
        ican: 'icon-help-alt',
        title: '<b>welcome!</b> Start your day with some alerts.',
    },
    {
        class: 'alert-warning',
        ican: 'icon-bell',
        title: '<b> Congratulation! </b>Your Product Added in Like List',
    },
    {
        class: 'alert-danger',
        ican: 'icon-thumb-down',
        title: 'Your <b> Perfomance </b> is down on this week',
    },
    {
        class: 'alert-light',
        ican: 'icon-alert txt-dark',
        title: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        ican: 'icon-info-alt',
        title: 'You can check in on some of those fields below.',
    },
]


export const textAaAction: colorTheme[] = [
    
    {
        class: 'alert-primary',
        dismisClass: 'bg-primary',
        ican: 'icon-timer',
        title: 'Your time Over after <b>5</b> miniute',
    },
    {
        class: 'alert-secondary',
        dismisClass: 'bg-secondary',
        ican: 'icon-heart',
        title: 'Oh snap! Change a few things up and submit again.',
    },
    {
        class: 'alert-success',
        dismisClass: 'bg-success',
        ican: 'icon-thumb-up alert-center',
        title: '<b> Well done! </b>You successfully read this important alert message.',
    },
    {
        class: 'alert-info',
        dismisClass: 'bg-info',
        ican: 'icon-help-alt',
        title: '<b>welcome!</b> Start your day with some alerts.',
    },
    {
        class: 'alert-warning',
        dismisClass: 'bg-warning',
        ican: 'icon-bell',
        title: '<b> Congratulation! </b>Your Product Added in Like List',
    },
    {
        class: 'alert-danger',
        dismisClass: 'bg-danger',
        ican: 'icon-thumb-down',
        title: 'Your <b> Perfomance </b> is down on this week',
    },
    {
        class: 'alert-light',
        dismisClass: 'bg-light txt-dark',
        ican: 'icon-alert txt-dark',
        title: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        dismisClass: 'bg-light txt-dark',
        ican: 'icon-info-alt',
        title: 'You can check in on some of those fields below.',
    },
]



export const aextasaction: colorTheme[] = [
    
    {
        class: 'alert-primary',
        ican: 'icon-timer',
        title: 'Your time Over after <b>5</b> miniute',
    },
    {
        class: 'alert-secondary',
        ican: 'icon-heart',
        title: 'Oh snap! Change a few things up and submit again.',
    },
    {
        class: 'alert-success',
        ican: 'icon-thumb-up alert-center',
        title: '<b> Well done! </b>You successfully read this important alert message.',
    },
    {
        class: 'alert-info',
        ican: 'icon-help-alt',
        title: '<b>welcome!</b> Start your day with some alerts.',
    },
    {
        class: 'alert-warning',
        ican: 'icon-bell',
        title: '<b> Congratulation! </b>Your Product Added in Like List',
    },
    {
        class: 'alert-danger',
        ican: 'icon-thumb-down',
        title: 'Your <b> Perfomance </b> is down on this week',
    },
    {
        class: 'alert-light',
        ican: 'icon-alert txt-dark',
        title: 'You can check in on some of those fields below.',
    },
    {
        class: 'alert-dark',
        ican: 'icon-info-alt',
        title: 'You can check in on some of those fields below.',
    },
]


