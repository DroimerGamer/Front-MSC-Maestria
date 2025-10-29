

export const buttonData = [
  {
    color: "primary",
    child: [
      {
        title: "Option 1",
        id: "radio7",
        name: "radio1",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio8",
        name: "radio1",
        checked: true,
      },
    ],
  },
  {
    color: "secondary",
    child: [
      {
        title: "Option 1",
        id: "radio9",
        name: "radio2",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio10",
        name: "radio2",
        checked: true,
      },
    ],
  },
  {
    color: "success",
    child: [
      {
        title: "Option 1",
        id: "radio11",
        name: "radio3",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio12",
        name: "radio3",
        checked: true,
      },
    ],
  },
  {
    color: "info",
    child: [
      {
        title: "Option 1",
        id: "radio13",
        name: "radio4",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio14",
        name: "radio4",
        checked: true,
      },
    ],
  },
  {
    color: "warning",
    child: [
      {
        title: "Option 1",
        id: "radio15",
        name: "radio5",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio16",
        name: "radio5",
        checked: true,
      },
    ],
  },
  {
    color: "danger",
    child: [
      {
        title: "Option 1",
        id: "radio17",
        name: "radio6",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio18",
        name: "radio6",
        checked: true,
      },
    ],
  },
  {
    color: "light",
    child: [
      {
        title: "Option 1",
        id: "radio19",
        name: "radio7",
        checked: false,
      },
      {
        title: "Option 2",
        id: "radio19",
        name: "radio7",
        checked: true,
      },
    ],
  },
];

export const checkBoxData = [
  {
    color: "primary",
    child: [
      {
        title: "Option 1",
        id: "1",
      },
      {
        title: "Option 2",
        id: "2",
      },
    ],
  },
  {
    color: "secondary",
    child: [
      {
        title: "Option 1",
        id: "3",
      },
      {
        title: "Option 2",
        id: "4",
      },
    ],
  },
  {
    color: "success",
    child: [
      {
        title: "Option 1",
        id: "5",
      },
      {
        title: "Option 2",
        id: "6",
      },
    ],
  },
  {
    color: "info",
    child: [
      {
        title: "Option 1",
        id: "7",
      },
      {
        title: "Option 2",
        id: "8",
      },
    ],
  },
  {
    color: "warning",
    child: [
      {
        title: "Option 1",
        id: "9",
      },
      {
        title: "Option 2",
        id: "10",
      },
    ],
  },
  {
    color: "danger",
    child: [
      {
        title: "Option 1",
        id: "11",
      },
      {
        title: "Option 2",
        id: "12",
      },
    ],
  },
  {
    color: "light",
    child: [
      {
        title: "Option 1",
        id: "13",
      },
      {
        title: "Option 2",
        id: "14",
      },
    ],
  },
];

export class buttons {
  static defaultButtons = [
    {
      buttonTitle: "Default Buttons",
      buttonSubTitle: `Bootstrap state buttons`,
      buttonTypeClass: "",
      buttons: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "danger",
        "light",
      ],
    },
    {
      buttonTitle: "Flat Button",
      buttonSubTitle: `Add <code>.btn-square</code> class for flat button`,
      buttonTypeClass: "btn-square",
      buttons: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "danger",
        "light",
      ],
    },
  ];

  static defaultButtons2 = [
    {
      id: 1,
      btnClass: "primary",
      buttonName: "Primary Button",
    },
    {
      id: 2,
      btnClass: "secondary",
      buttonName: "Secondary Button",
    },
    {
      id: 3,
      btnClass: "success",
      buttonName: "Success Button",
    },
    {
      id: 4,
      btnClass: "info",
      buttonName: "Info Button",
    },
    {
      id: 5,
      btnClass: "warning",
      buttonName: "Warning Button",
    },
    {
      id: 6,
      btnClass: "danger",
      buttonName: "Danger Button",
    },
    {
      id: 7,
      btnClass: "light",
      buttonName: "Light Button",
    },
  ];

  static buttonsGroup = [
    {
      btnClass: ["primary"],
    },
    {
      btnClass: ["secondary"],
    },
    {
      btnClass: ["success"],
    },
    {
      btnClass: ["info"],
    },
    {
      btnClass: ["warning"],
    },
    {
      btnClass: ["danger"],
    },
    {
      btnClass: ["light"],
    },
    {
      btnClass: ["dark"],
    },
  ];
}
