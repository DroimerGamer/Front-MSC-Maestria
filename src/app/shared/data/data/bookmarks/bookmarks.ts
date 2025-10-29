
export interface bookmarkModel {
    collection: string;
    desc: string;
    favourite: boolean
    id: number
    img: string;
    title: string;
    url: string;
}

export interface AllbookMark {
    title_id: number;
    status: boolean;
    lists: string;
    value: {
        id: number,
        img: string,
        title: string,
        url: string,
        desc: string,
        collection: string;
        favourite: boolean;
    }[]

}

export const bookMarkDataList = [
    {
        title_id: 1,
        status: true,
        lists: 'Created By Me',
        value: [
            {
                id: 1,
                img: 'assets/images/lightgallry/01.jpg',
                url: 'https://admin.pixelstrap.com/koho/template/landing-page.html',
                title: 'Koho Template',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                collection: 'General',
                favourite: false,
            },
            {
                id: 2,
                img: 'assets/images/lightgallry/02.jpg',
                url: 'https://admin.pixelstrap.com/tivo/template/landing-page.html',
                title: 'Tivo Template',
                desc: 'Universal is beautifully crafted, clean and modern designed admin theme',
                collection: 'General',
                favourite: false,
            },
            {
                id: 3,
                img: 'assets/images/lightgallry/03.jpg',
                url: 'https://angular.pixelstrap.com/endless/landing',
                title: 'Angular Theme',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme',
                collection: 'Fs',
                favourite: false,
            },
            {
                id: 4,
                img: 'assets/images/lightgallry/04.jpg',
                url: 'http://themes.pixelstrap.com/multikart/back-end/index.html',
                title: 'Multikart Admin',
                desc: 'Multikart Admin is modern designed admin theme',
                collection: 'General',
                favourite: false,
            },
            {
                id: 5,
                img: 'assets/images/lightgallry/05.jpg',
                url: 'http://themes.pixelstrap.com/multikart',
                title: 'Ecommerece theme',
                desc: 'Multikart HTML template is an apparently simple but highly functional tempalate designed for creating a flourisahing online business.',
                collection: 'Fs',
                favourite: false,
            },
            {
                id: 6,
                img: 'assets/images/lightgallry/06.jpg',
                url: 'http://vue.pixelstrap.com/tovo/home-one',
                title: 'Tovo app landing page',
                desc: 'Amazing Landing Page With Easy Customization',
                collection: 'General',
                favourite: false,
            }
        ]
    },
    {
        title_id: 2,
        status: false,
        lists: 'Favourites',
        value: []
    },
    {
        title_id: 3,
        status: false,
        lists: 'Shared With Me',
        value: []
    },
    {
        title_id: 4,
        status: false,
        lists: 'My Bookmark',
        value: [
            {
                id: 1,
                img: 'assets/images/lightgallry/07.jpg',
                url: 'https://admin.pixelstrap.com/koho/template/landing-page.html',
                title: 'Koho Template',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                collection: 'General',
                favourite: false
            },
            {
                id: 2,
                img: 'assets/images/lightgallry/07.jpg',
                url: 'https://admin.pixelstrap.com/tivo/template/landing-page.html',
                title: 'Tivo Template',
                desc: 'Universal is beautifully crafted, clean and modern designed admin theme',
                collection: 'General',
                favourite: false
            },
            {
                id: 3,
                img: 'assets/images/lightgallry/01.jpg',
                url: 'https://angular.pixelstrap.com/endless/landing',
                title: 'Angular Theme',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                collection: 'Fs',
                favourite: false
            },
            {
                id: 4,
                img: 'assets/images/lightgallry/07.jpg',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                url: 'http://themes.pixelstrap.com/multikart/back-end/index.html',
                title: 'Multikart Admin',
                collection: 'General',
                favourite: false
            },
            {
                id: 5,
                img: 'assets/images/lightgallry/07.jpg',
                url: 'http://themes.pixelstrap.com/multikart',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                title: 'Ecommerece theme',
                collection: 'Fs',
                favourite: false
            },
            {
                id: 6,
                img: 'assets/images/lightgallry/07.jpg',
                url: 'http://vue.pixelstrap.com/tovo/home-one',
                desc: 'Endless is beautifully crafted, clean and modern designed admin theme with 6 different demos and light - dark versions.',
                title: 'Tovo app landing page',
                collection: 'General',
                favourite: false
            }
        ]
    },
]

export const tags = [
    {
        title_id: 5,
        status: false,
        lists: 'Notification',
        value: []
    },
    {
        title_id: 6,
        status: false,
        lists: 'Newsletter',
        value: []
    },

]


