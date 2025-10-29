import { Routes } from "@angular/router";
import { HomeComponent } from "src/app/components/dashboard/home/home.component";

export const content: Routes = [
    {
        path: 'home',
        component :HomeComponent,
        data: {
            title: "Inicio",
            breadcrumb: "Inicio",
          },
    },
    {
        path: 'pages',
        loadChildren: () => import('../../components/dashboard/dashboard-routing').then(m => m.DashboardRouting),
        data: {
            title: "Inicio",
            breadcrumb: "Dashboard",
        }
    },
]