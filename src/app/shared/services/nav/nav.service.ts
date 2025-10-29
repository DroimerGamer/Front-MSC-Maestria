import { Injectable, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import {
  BehaviorSubject,
  Subject,
  debounceTime,
  fromEvent,
  takeUntil,
} from "rxjs";

import { LoginService } from "src/app/auth/login/login.service";

export interface Menu {
  items: Menu[];
  headTitle1: string;
  path?: string;
  title?: string;
  icon?: string;
  type?: string;
  badgeType?: string;
  badgeValue?: string;
  active?: boolean;
  bookmark?: boolean;
  children?: Menu[];
  breadCrumb: boolean;
}

export interface subMenu {
  title?: string;
  icon?: string;
  type?: string;
  badgeType?: string;
  badgeValue?: string;
  active?: boolean;
  path?: string;
  children: children[];
}

export interface children {
  path?: string;
  title?: string;
  type?: string;
  active?: boolean;
}

export interface menuSub {
  children: any;
  active: boolean;
  path: string;
  title: string;
  type: string;
}

@Injectable({
  providedIn: "root",
})
export class NavService implements OnInit{
  public screenWidth: BehaviorSubject<number> = new BehaviorSubject(
    window.innerWidth
  );
  private unsubscriber: Subject<any> = new Subject();

  // Full screen
  public fullScreen: boolean = false;

  // Mega Menu
  public megaMenu: boolean = false;
  public levelMenu: boolean = false;

  // Language
  public language: boolean = false;
  // Collapse Sidebar
  public collapseSidebar: boolean = window.innerWidth < 1200 ? true : false;

  constructor(private router: Router, private service: LoginService) {
    this.setScreenWidth(window.innerWidth);
    fromEvent(window, "resize")
      .pipe(debounceTime(0), takeUntil(this.unsubscriber))
      .subscribe((evt: any) => {
        this.setScreenWidth(evt.target.innerWidth);
        if (evt.target.innerWidth < 1200) {
          this.collapseSidebar = true;
        }else {
          this.collapseSidebar = false;
        }
      });
  }
  

  ngOnDestroy() {
    this.unsubscriber.complete();
  }

  private setScreenWidth(width: number): void {
    this.screenWidth.next(width);
  }

  MENUITEMS: Menu[] | any = [
    {
      headTitle1: "Páginas",
    },
    {
      children: [
        {
          title: "Pacientes",
          icon: "list",
          type: "sub",
          active: true,
          children: [
            { path: "/pages/pacientes", title: "Ver Pacientes",  type: "link" },
            { path: "/pages/agregar-paciente", title: "Agregar Paciente", type: "link" },
          ],
        },
        {
          path: "/pages/ayuda",
          title: "Ayuda",
          icon: "help-circle",
          type: "link",
        },
        {
          path: "/pages/perfil",
          title: "Perfil",
          icon: "user",
          type: "link",
        },
        {
          path: "/pages/usuarios",
          title: "Usuarios",
          icon: "users",
          type: "link",
        },
      ],
    },
  ];

  // Define el menú para administradores
  MENUITEMSADMIN: Menu[] | any = [
  {
    headTitle1: "Menú",
  },
  {
    children: [
      {
        path: "/pages/home",
        title: "Inicio",
        icon: "home",
        type: "link",
      },
      {
        title: "Pacientes",
        icon: "list",
        type: "sub",
        active: true,
        children: [
          { path: "/pages/pacientes", title: "Ver Pacientes",  type: "link" },
          { path: "/pages/agregar-paciente", title: "Agregar Paciente", type: "link" },
        ],
      },
      {
        path: "/pages/ayuda",
        title: "Ayuda",
        icon: "help-circle",
        type: "link",
      },
      {
        path: "/pages/perfil",
        title: "Perfil",
        icon: "user",
        type: "link",
      },
      {
        path: "/pages/usuarios",
        title: "Usuarios",
        icon: "users",
        type: "link",
      },
    ],
  },
];

MENUITEMSUSERS: Menu[] | any = [
  {
    headTitle1: "Pages",
  },
  {
    children: [
      {
        path: "/pages/home",
        title: "Home",
        icon: "home",
        type: "link",
      },
      {
        title: "Pacientes",
        icon: "list",
        type: "sub",
        active: true,
        children: [
          { path: "/pages/pacientes", title: "Ver Pacientes",  type: "link" },
          { path: "/pages/agregar-paciente", title: "Agregar Paciente", type: "link" },
        ],
      },
      {
        path: "/pages/ayuda",
        title: "Ayuda",
        icon: "help-circle",
        type: "link",
      },
      {
        path: "/pages/perfil",
        title: "Perfil",
        icon: "user",
        type: "link",
      },
    ],
  },
];


  items = new BehaviorSubject<Menu[]>(this.MENUITEMS);

  ngOnInit(): void {
   

  }
}
