import { Component, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AyudaComponent } from "./ayuda/ayuda.component";
import { HomeComponent } from "./home/home.component";
import { PacientesComponent } from "./pacientes/pacientes.component";
import { PerfilComponent } from "./perfil/perfil.component";
import { UsuariosComponent } from "./usuarios/usuarios.component";
import { AgregarPacienteComponent } from "./agregar-paciente/agregar-paciente.component";
import { ExpedienteComponent } from "./expediente/expediente.component";
import { ResultadoComponent } from "./expediente/resultado/resultado.component";
import { LoginService } from "src/app/auth/login/login.service";
import { GraficoConocimientoComponent } from "./grafico-conocimiento/grafico-conocimiento.component";


const routes: Routes = [
    {
      path: "home",
      component: HomeComponent, canActivate: [LoginService],
      data: {
        title: "Inicio",
        breadcrumb: "inicio",
      },
    },
    {
      path: "pacientes",
      component: PacientesComponent, canActivate: [LoginService],
      data: {
        title: "Pacientes",
        breadcrumb: "pacientes",
      },
    },
    {
        path: "ayuda",
        component: AyudaComponent, canActivate: [LoginService],
        data: {
          title: "Ayuda",
          breadcrumb: "ayuda",
        },
      },
      {
        path: "perfil",
        component: PerfilComponent, canActivate: [LoginService],
        data: {
          title: "Perfil",
          breadcrumb: "Perfil",
        },
      },
      {
        path: "usuarios",
        component: UsuariosComponent, canActivate: [LoginService],
        data: {
          title: "Usuarios",
          breadcrumb: "Usuarios",
        },
      },
      {
        path: "agregar-paciente",
        component: AgregarPacienteComponent, canActivate: [LoginService],
        data: {
          title: "Agregar Paciente",
          breadcrumb: "Agregar Paciente",
        },
      },
      {
        path: "expediente",
        component: ExpedienteComponent, canActivate: [LoginService],
        data:{
          title: "Expediente",
          breadcrumb: "Expediente",
        },
      },
   /*   {
        path: "grafico-conocimiento",
        component: GraficoConocimientoComponent, canActivate: [LoginService],
        data:{
          title: "Biblioteca",
          breadcrumb: "Biblioteca",
        }
      }, */
      {
        path:"resultado",
        component: ResultadoComponent, canActivate: [LoginService],
        data:{
          title:"resultado",
          breadcrumb:"Resultado"
        }
      }
  ];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
  })
export class DashboardRouting {

}
