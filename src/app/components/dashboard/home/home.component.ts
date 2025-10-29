import { Component, OnInit } from '@angular/core';
import * as data from '../../../shared/data/data/widgets/general'
import * as data1 from '../../../shared/data/charts/widgets';

import { CommanTopDataComponent } from './comman-top-data/comman-top-data.component';
import { WidgetChartComponent } from './widget-chart/widget-chart.component';
import { PrediccionService } from '../expediente/predicciones/prediccion.service';
import { ElectroService } from '../expediente/electro/electro.service';
import { PacientesService } from '../pacientes/pacientes.service';
import { commanData } from '../../../shared/data/data/widgets/general';
import { GraficoPastelComponent } from './grafico-pastel/grafico-pastel.component';
import { HolterService } from '../expediente/holter/holter.service';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommanTopDataComponent, WidgetChartComponent, GraficoPastelComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit{

  constructor(private serPred:PrediccionService, private serElectro:ElectroService, private pacservice:PacientesService, private holterservice:HolterService){
    this.commanData1 = {
      name: '',
      price: '',
      svg: '',
      class: '',
      style: ''
    };
    
    this.commanData2 = {
      name: '',
      price: '',
      svg: '',
      class: '',
      style: ''
    };

    this.commanData3 = {
      name: '',
      price: '',
      svg: '',
      class: '',
      style: ''
    };

    this.commanData4 = {
      name: '',
      price: '',
      svg: '',
      class: '',
      style: ''
    }
  } 
  ngOnInit(): void {
    this.serPred.getNumPred().subscribe(
      resp=>{
        this.commanData1.name = 'Predicciones';
        this.commanData1.price = resp.total.toString();
        this.commanData1.svg = 'assets/svg/general/ia2.svg';
        this.commanData1.class = 'progress-gradient-success';
        this.commanData1.style = '90%';
      },err=>{
        console.log(err)
      }
    ); 
    this.serElectro.getNumElectro().subscribe(
      resp=> {
        this.commanData2.name = 'Electrocardiogramas';
        this.commanData2.price = resp.total.toString();
        this.commanData2.svg = 'assets/svg/general/heart-pulse.svg';
        this.commanData2.class = 'progress-gradient-primary';
        this.commanData2.style = '90%';
      }, err=> {
        console.log(err);
      }
    );
    this.pacservice.getNumPacientes().subscribe(resp=>{
      this.commanData3.name = 'Pacientes';
      this.commanData3.price = resp.total.toString();
      this.commanData3.svg = 'assets/svg/general/a4.svg';
      this.commanData3.class = 'progress-gradient-success';
      this.commanData3.style = '90%';

    }, err => {
      console.log(err);
    });

    this.holterservice.getNumHolter().subscribe(resp=>{
      this.commanData4.name = 'Holter';
      this.commanData4.price = resp.total.toString();
      this.commanData4.svg = 'assets/svg/general/a9.svg';
      this.commanData4.class = 'progress-gradient-danger';
      this.commanData4.style = '90%';
    }, error=>{

    });
    
  }
  
  public commanData1:commanData;
  public commanData2:commanData;
  public commanData3:commanData;
  public commanData4:commanData;

  public chart1 = data1.chart1;
  public chart2 = data1.chart2;
  public chart3 = data1.chart3;
}


