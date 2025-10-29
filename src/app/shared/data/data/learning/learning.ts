export const learningTop = [
  {
    id: 1,
    img: "assets/images/faq/1.jpg",
    date: "05",
    month: "January 2021",
    title: "Java Language",
    by: "Paige Turner",
    hits: "15",
    dace: "Java is an object-oriented programming language. Sun Microsystems first released Java in the year 1995. It is popularly used for developing Java applications in data centers, laptops, cell phones, game consoles, and scientific supercomputers. There are multiple websites and applications which will not work if Java is not installed.",
  },
  {
    id: 2,
    img: "assets/images/faq/2.jpg",
    date: "10",
    month: "March 2023",
    title: "Web Development",
    by: " Petey Cruiser ",
    hits: "34",
    dace: "Web development is the work involved in developing a website for the Internet or an intranet (a private network).Web development can range from developing a simple single static page of plain text to complex web applications, electronic businesses, and social network services, and many more such applications and websites are being created every day.",
  },
];
export const learning = [
  {
    id: 1,
    img: "assets/images/faq/3.jpg",
    title: "Web Devlopment.",
    dace: "This course is designed to start you on a path toward future studies in web development and design.",
  },
  {
    id: 2,
    img: "assets/images/faq/1.jpg",
    title: "Web Design.",
    dace: "A Web Designing course belongs to the field of Computer Science and IT.to learn various techniques..",
  },
  {
    id: 3,
    img: "assets/images/faq/4.jpg",
    title: "UX Development.",
    dace: "User interface design (UI) is the design for machines and software, such as mobile devices, computers.",
  },
  {
    id: 4,
    img: "assets/images/faq/2.jpg",
    title: "Spoken English.",
    dace: "Spoken English Courses are pursued by candidates from all levels to improve their communication skills.",
  },
  {
    id: 5,
    img: "assets/images/faq/4.jpg",
    title: "Web Devlopment.",
    dace: "A Web Development course belongs to the field of Computer Science and IT. to learn various techniques.",
  },
  {
    id: 6,
    img: "assets/images/faq/3.jpg",
    title: "Advance Design",
    dace: "This course is designed to start you on a path toward future studies in web development and design.",
  },
];

export interface Category {
  id: number;
  title: string;
  name?: string;
  type: string;
  chackId?: string;
  chack: ChackItem[];
}

export interface ChackItem {
  chackId: string;
  chackTitle: string;
  checked?: boolean;
}

export const findCourse: Category[] = [
  {
    id: 1,
    title: "Categories",
    type: "checkbox",
    chack: [
      {
        chackId: "1",
        chackTitle: "Accounting",
      },
      {
        chackId: "2",
        chackTitle: "Design",
      },
      {
        chackId: "3",
        chackTitle: "Development",
      },
      {
        chackId: "4",
        chackTitle: "Management",
      },
    ],
  },
  {
    id: 2,
    title: "Duration",
    type: "checkbox",
    chackId: "chk-ani",
    chack: [
      {
        chackId: "5",
        chackTitle: "0-50 hours",
      },
      {
        chackId: "6",
        chackTitle: "50-100 hours",
      },
      {
        chackId: "7",
        chackTitle: "100+ hours",
      },
    ],
  },
  {
    id: 3,
    title: "Price",
    name: "rdo-ani",
    type: "radio",
    chack: [
      {
        chackId: "edo-ani1",
        chackTitle: "All Courses",
        checked: false,
      },
      {
        chackId: "edo-ani2",
        chackTitle: "Paid Courses",
        checked: false,
      },
      {
        chackId: "edo-ani3",
        chackTitle: "Free Courses",
        checked: true,
      },
    ],
  },
  {
    id: 4,
    title: "Status",
    type: "checkbox",
    chackId: "chk-ani",
    chack: [
      {
        chackId: "chk-ani1",
        chackTitle: "Registration",
      },
      {
        chackId: "chk-ani2",
        chackTitle: "Progress",
      },
      {
        chackId: "chk-ani3",
        chackTitle: "Completed",
      },
    ],
  },
];

export const Categories = [
  {
    id: 1,
    title: "Design",
    designer: [
      {
        designerTitle: "UI Design",
        count: "28",
      },
      {
        designerTitle: "UX Design",
        count: "35",
      },
      {
        designerTitle: "Interface Design",
        count: "17",
      },
      {
        designerTitle: "User Experience",
        count: "26",
      },
    ],
  },
  {
    id: 2,
    title: "Development",
    designer: [
      {
        designerTitle: "Frontend Development",
        count: "48",
      },
      {
        designerTitle: "Backend Development",
        count: "19",
      },
    ],
  },
];

export const upcomingCourses = [
  {
    id: 1,
    title: "UX Development",
    courseBy: "Development Team",
    date: "18",
    month: "Dec",
    rating: "",
  },
  {
    id: 2,
    title: "Business Analyst",
    courseBy: "Analyst Team",
    date: "28",
    month: "Dec",
    rating: "",
  },
  {
    id: 3,
    title: "Web Development",
    courseBy: "Designer",
    date: "5",
    month: "Jan",
    rating: "",
  },
];

export const comment = [
  {
    img: "assets/images/blog/comment.jpg",
    name: "Jolio Mark",
    designation: "( Designer )",
    hits: "02",
    comments: "598",
    decs: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
    reply: false,
  },
  {
    img: "assets/images/blog/9.jpg",
    name: "Jolio Mark",
    designation: "( Designer )",
    hits: "",
    comments: "",
    decs: "The best thing is location and drive through the forest. The resort is 35km from Ramnagar. The gardens are well kept and maintained. Its a good place for relaxation away from the city noise. The staff is very friendly and overall we had a really good & fun time, thanks to staff member - Bhairav, Rajat, Gunanand, Lokesh & everyone else. And also we went for an adventurous night safari and saw barking deers, tuskar elephant.",
    reply: true,
  },
  {
    img: "assets/images/blog/4.jpg",
    name: "Jolio Mark",
    designation: "( Designer )",
    hits: "02",
    comments: "598",
    decs: "Clean resort with maintained garden but rooms are average Lack of sdcommunication between the staff members. Receptionsit full of attitude. sdArrogant staff. Except good view there is nothing great in this sdproperty.Resort is 35 kms away from Ramnagar Town.",
    reply: false,
  },
];
