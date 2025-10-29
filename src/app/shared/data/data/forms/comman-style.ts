export interface OptionData {
  datas: {
    description: string;
    header: string;
    class: string;
    items: {
      id: string;
      subTitle: string;
      subTitleDescription: string;
      subTitleINR: number;
      subTitlebg: string;
      subtitleRadioColor: string;
    }[];
  }[];
}

export const commanStyle: OptionData[] = [
  {
    datas: [
      {
        description: "This option is show buydefault you don't need to add any extra class",
        header: "Default Style",
        class: "",
        items: [
          {
            id: "radio14",
            subTitle: "COD",
            subTitleDescription:"Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 50,
            subTitlebg: "radio-primary",
            subtitleRadioColor: "badge-primary",
          },
          {
            id: "radio13",
            subTitle: "FAST",
            subTitleDescription: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 100,
            subTitlebg: "radio-secondary",
            subtitleRadioColor: "badge-secondary",
          },
        ],
      },
    ],
  },
  {
    datas: [
      {
        description: "By adding .plain-style class to .mega-inline You can archive this style",
        header: "No Border",
        class: "plain-style",
        items: [
          {
            id: "radio11",
            subTitle: "COD",
            subTitleDescription:"Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 50,
            subTitlebg: "radio-primary",
            subtitleRadioColor: "badge-primary",
          },
          {
            id: "radio12",
            subTitle: "FAST",
            subTitleDescription: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 100,
            subTitlebg: "radio-secondary",
            subtitleRadioColor: "badge-secondary",
          },
          
        ],
      },
    ],
  },
  {
    datas: [
      {
        description: "By adding .border-style class to .mega-inline You can archive this style",
        header: "Solid Border Style",
        class: "border-style",
        items: [
          {
            id: "radio15",
            subTitle: "COD",
            subTitleDescription:"Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 50,
            subTitlebg: "radio-primary",
            subtitleRadioColor: "badge-primary",
          },
          {
            id: "radio16",
            subTitle: "FAST",
            subTitleDescription: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 100,
            subTitlebg: "radio-secondary",
            subtitleRadioColor: "badge-secondary",
          },
        ],
      },
    ],
  },
  {
    datas: [
      {
        description: "By adding .offer-style class to .mega-inline You can archive this style",
        header: "Offer Style Border",
        class: "offer-style",
        items: [
          {
            id: "radio17",
            subTitle: "COD",
            subTitleDescription:"Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 50,
            subTitlebg: "radio-primary",
            subtitleRadioColor: "badge-primary",
          },
          {
            id: "radio18",
            subTitle: "FAST",
            subTitleDescription: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
            subTitleINR: 100,
            subTitlebg: "radio-secondary",
            subtitleRadioColor: "badge-secondary",
          },
        ],
      },
    ],
  },
];

