export const aboutMe = [
    {
        icon: 'briefcase',
        name: 'UX desginer at Pixelstrap',
        location: 'banglore - 2023'
    },
    {
        icon: 'book',
        name: 'studied computer science',
        location: 'at london univercity - 2023'
    },
    {
        icon: 'heart',
        name: 'relationship status',
        location: 'single'
    },
    {
        icon: 'map-pin',
        name: 'lived in london',
        location: 'last 5 year'
    }
    , {
        icon: 'droplet',
        name: 'blood group',
        location: 'O+ positive'
    }
]

export const followers = [
    {
        img: 'assets/images/user/2.png',
        name: 'Bucky Barnes',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/3.png',
        name: 'Sarah Loren',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/3.png',
        name: 'Jason Borne',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/10.jpg',
        name: 'Comeren Diaz',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/11.png',
        name: 'Andew Jon',
        title: 'Add Friend'
    }
]

export const following = [

    {
        img: 'assets/images/user/3.png',
        name: 'Sarah Loren',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/2.png',
        name: 'Bucky Barnes',
        title: 'Add Friend'
    },

    {
        img: 'assets/images/user/10.jpg',
        name: 'Jason Borne',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/3.jpg',
        name: 'Comeren Diaz',
        title: 'Add Friend'
    },
    {
        img: 'assets/images/user/11.png',
        name: 'Andew Jon',
        title: 'Add Friend'
    }
]

export const latestPhoto = [
    {
        img: 'assets/images/social-app/post-1.png'
    },
    {
        img: 'assets/images/social-app/post-2.png'
    },
    {
        img: 'assets/images/social-app/post-3.png'
    },
    {
        img: 'assets/images/social-app/post-4.png'
    },
    {
        img: 'assets/images/social-app/post-5.png'
    },
    {
        img: 'assets/images/social-app/post-6.png'
    },
    {
        img: 'assets/images/social-app/post-7.png'
    },
    {
        img: 'assets/images/social-app/post-8.png'
    }
]

export const friends = [
    {
        img: 'assets/images/user/3.jpg'
    },
    {
        img: 'assets/images/user/5.jpg'
    },
    {
        img: 'assets/images/user/1.jpg'
    },
    {
        img: 'assets/images/user/2.png'
    },
    {
        img: 'assets/images/user/3.png'
    },
    {
        img: 'assets/images/user/6.jpg'
    },
    {
        img: 'assets/images/user/10.jpg'
    },
    {
        img: 'assets/images/user/14.png'
    },
    {
        img: 'assets/images/user/1.jpg'
    },
    {
        img: 'assets/images/user/4.jpg'
    },
    {
        img: 'assets/images/user/11.png'
    },
    {
        img: 'assets/images/user/8.jpg'
    },
]


export interface Schema {
    profileImg: string,
    userName: string,
    hour: string,
    img: string,
    post1: string,
    post2: string,
    post3: string,
    title: string,
    descriotion: string,
    like: string,
    likeIcon: string,
    likeCount: number,
    comment: string,
    commentiIon: string,
    commentCount: number,
    share: string,
    shareCount: number,
    shareIcon: string,
}

export const simplePost1: Schema = {
    profileImg: 'assets/images/user/7.jpg',
    userName: 'Emay Walter',
    hour: '22 Hours ago',
    img: 'assets/images/user-profile/post1.jpg',
    post1: 'assets/images/user/3.jpg',
    post2: 'assets/images/user/3.jpg',
    post3: 'assets/images/user/3.jpg',
    title: '+5 people react this post',
    descriotion: "Dressing is a way of life. My customers are successful working women. I want people to be afraid of the women I dress. Age is something only in your head or a stereotype. Age means nothing when you are passionate about something. There has to be a balance between your mental satisfaction and the financial needs of your company.",
    like: 'Like',
    likeIcon: 'heart',
    likeCount: 50,
    comment: 'Comment',
    commentiIon: 'message-square',
    commentCount: 70,
    share: 'Share',
    shareCount: 20,
    shareIcon: 'share'
}

export const simplePost2: Schema = {
    profileImg: 'assets/images/user/7.jpg',
    userName: 'Emay Walter',
    hour: '2 Hours ago',
    img: 'assets/images/user-profile/post4.jpg',
    post1: 'assets/images/user/3.jpg',
    post2: 'assets/images/user/5.jpg',
    post3: 'assets/images/user/1.jpg',
    title: '+20 people react this post',
    descriotion: "Comfort is very important to me. I think people live better in big houses and in big clothes. Design and style should work toward making you look good and feel good without a lot of effort so you can get on with the things that matter. My shows are about the complete woman who swallows it all. Its a question of survival. Those fashion designers are just crazy; but arent we all? You can only go forward by making mistakes.",
    like: 'Like',
    likeIcon: 'heart',
    likeCount: 407,
    comment: 'Comment',
    commentiIon: 'message-square',
    commentCount: 302,
    share: 'Share',
    shareCount: 180,
    shareIcon: 'share'
}


export const userCards = [
    {
        id: 1,
        image: 'assets/images/user-card/1.jpg',
        profileImg: 'assets/images/avtar/3.jpg',
        name: 'Mark Jecno',
        designation: 'Manager',
        follower: '9564',
        following: '49',
        totalPost: '96'
    },
    {
        id: 2,
        image: 'assets/images/user-card/2.jpg',
        profileImg: 'assets/images/avtar/16.jpg',
        name: 'Johan Deo',
        designation: 'Designer',
        follower: '2578',
        following: '26',
        totalPost: '96'
    },
    {
        id: 3,
        image: 'assets/images/user-card/3.jpg',
        profileImg: 'assets/images/avtar/11.jpg',
        name: 'Dev John',
        designation: 'Developer',
        follower: '6545',
        following: '91',
        totalPost: '21'
    },
    {
        id: 4,
        image: 'assets/images/user-card/7.jpg',
        profileImg: 'assets/images/avtar/16.jpg',
        name: 'Johan Deo',
        designation: 'Designer',
        follower: '2578',
        following: '26',
        totalPost: '96'
    },
    {
        id: 5,
        image: 'assets/images/user-card/5.jpg',
        profileImg: 'assets/images/avtar/11.jpg',
        name: 'Dev John',
        designation: 'Developer',
        follower: '6545',
        following: '91',
        totalPost: '21'
    },
    {
        id: 6,
        image: 'assets/images/user-card/6.jpg',
        profileImg: 'assets/images/avtar/3.jpg',
        name: 'Mark Jecno',
        designation: 'Manager',
        follower: '9564',
        following: '49',
        totalPost: '96'
    },
]
