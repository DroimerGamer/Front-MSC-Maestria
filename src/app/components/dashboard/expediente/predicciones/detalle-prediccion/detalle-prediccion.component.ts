import { Component, ElementRef, ViewChild, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrediccionService } from '../prediccion.service';
import { Predictions } from 'src/app/shared/model/prediction';
import { GraficoArbolComponent } from '../grafico-arbol/grafico-arbol.component';
import { GraficoDispersionComponent } from '../grafico-dispersion/grafico-dispersion.component';
import html2canvas from 'html2canvas';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle-prediccion',
  standalone: true,
  imports: [GraficoArbolComponent, GraficoDispersionComponent, CommonModule],
  templateUrl: './detalle-prediccion.component.html',
  styleUrl: './detalle-prediccion.component.scss'
})
export class DetallePrediccionComponent implements OnInit {
  @Input() data: any;
  private _prediccion: Predictions;

  @ViewChild('miModal') miModal: ElementRef;
  @ViewChild(GraficoDispersionComponent, { read: ElementRef }) graficoDispersion: ElementRef;

  public get prediccion(): Predictions {
    return this._prediccion;
  }

  public set prediccion(value: Predictions) {
    this._prediccion = value;
  }

  constructor(private modal: NgbModal, private servpredic: PrediccionService) {}

  ngOnInit(): void {
    this.servpredic.getPrediccion(this.data.id).subscribe(res => {
      this.prediccion = res;
      this.servpredic.prediccion = res;
      this.servpredic.setArbolData(this.generaArbolJson(res));
    }, err => {
      console.log(err);
    });
  }

  imprimirModal(): void {
    const chartElement = document.getElementById('chart');
    const treeChartElement = document.getElementById('tree-chart');
  
    if (!chartElement || !treeChartElement) {
      console.error('No se encontraron los elementos del gráfico.');
      return;
    }
  
    const createCanvasImage = async (element: HTMLElement): Promise<string> => {
      try {
        const canvas = await html2canvas(element);
        return canvas.toDataURL('image/png');
      } catch (error) {
        console.error('Error al generar la imagen del canvas:', error);
        return '';
      }
    };
  
    const printImages = async () => {
      const chartImgData = await createCanvasImage(chartElement);
      const treeImgData = await createCanvasImage(treeChartElement);
  
      if (!chartImgData || !treeImgData) {
        console.error('No se pudieron generar las imágenes.');
        return;
      }
  
      const riesgoEcgRedondeado = Math.round(this.prediccion.riskecg * 100) / 100;
      const riesgoGeneralRedondeado = Math.round(this.prediccion.diagnostico * 100) / 100;
      const WindowPrt = window.open('', '', 'width=900,height=650');
  
      if (WindowPrt) {
        WindowPrt.document.write('<html><head><title>Print Chart</title></head><body>');
        WindowPrt.document.write('<p>Riesgo ECG: ' + riesgoEcgRedondeado + '</p>');
        WindowPrt.document.write('<p>Riesgo General: ' + riesgoGeneralRedondeado + '</p>');
        WindowPrt.document.write(`<img src="${treeImgData}" style="width: 100%;">`);
        WindowPrt.document.write(`<img src="${chartImgData}" style="width: 100%;">`);
        WindowPrt.document.write('</body></html>');
        WindowPrt.document.close();
        WindowPrt.focus();
        WindowPrt.print();
        WindowPrt.close();
      } else {
        console.error('No se pudo abrir la ventana de impresión.');
      }
    };
  
    printImages();
  }
  

  cerrar(): void {
    this.modal.dismissAll();
  }

  generaArbolJson(datos: Predictions) {
    return {
      name: "Riesgo MSC",
      children: [
        {
          name: "Patrón brugada", collapsed: !datos.brugada,
          children: [
            { name: "Si", value: datos.brugada ? 1 : 0, itemStyle: { color: datos.brugada ? 'red' : '' } },
            { name: "No", value: datos.brugada ? 0 : 1 }
          ]
        },
        {
          name: "Arritmia ventricular", collapsed: !datos.av,
          children: [
            { name: "Si", value: datos.av ? 1 : 0, itemStyle: { color: datos.av ? 'red' : '' } },
            { name: "No", value: datos.av ? 0 : 1 }
          ]
        },
        {
          name: "Síncope", collapsed: !datos.sincope,
          children: [
            { name: "Si", value: datos.sincope ? 1 : 0, itemStyle: { color: datos.sincope ? 'red' : '' } },
            { name: "No", value: datos.sincope ? 0 : 1 }
          ]
        },
        {
          name: "Ausencia de pulso", collapsed: !datos.aupulso,
          children: [
            { name: "Si", value: datos.aupulso ? 1 : 0, itemStyle: { color: datos.aupulso ? 'red' : '' } },
            { name: "No", value: datos.aupulso ? 0 : 1 }
          ]
        },
        {
          name: "Síncope por esfuerzo físico o ejercicio", collapsed: !datos.ejercicio,
          children: [
            { name: "Si", value: datos.ejercicio ? 1 : 0, itemStyle: { color: datos.ejercicio ? 'red' : '' } },
            { name: "No", value: datos.ejercicio ? 0 : 1 }
          ]
        },
        {
          name: "Síncope por sobresalto o estrés", collapsed: !datos.sobresalto,
          children: [
            { name: "Si", value: datos.sobresalto ? 1 : 0, itemStyle: { color: datos.sobresalto ? 'red' : '' } },
            { name: "No", value: datos.sobresalto ? 0 : 1 }
          ]
        },
        {
          name: "El paciente tiene una mutación genética patogénica", collapsed: !datos.mutacion,
          children: [
            { name: "Si", value: datos.mutacion ? 1 : 0, itemStyle: { color: datos.mutacion ? 'red' : '' } },
            { name: "No", value: datos.mutacion ? 0 : 1 }
          ]
        },
        {
          name: "Tiene historial de MSC previa", collapsed: !datos.historiamsc,
          children: [
            { name: "Si", value: datos.historiamsc ? 1 : 0, itemStyle: { color: datos.historiamsc ? 'red' : '' } },
            { name: "No", value: datos.historiamsc ? 0 : 1 }
          ]
        },
        {
          name: "Ha sufrido reanimación", collapsed: !datos.reanimacion,
          children: [
            { name: "Si", value: datos.reanimacion ? 1 : 0, itemStyle: { color: datos.reanimacion ? 'red' : '' } },
            { name: "No", value: datos.reanimacion ? 0 : 1 }
          ]
        },
        {
          name: "Tiene historial Familiar de MSC ", collapsed: !datos.historiamsc,
          children: [
            { name: "Si", value: datos.historiamsc ? 1 : 0, itemStyle: { color: datos.historiamsc ? 'red' : '' } },
            { name: "No", value: datos.historiamsc ? 0 : 1 }
          ]
        },
        {
          name: "Tiene una enfermedad asociada a MSC", collapsed: !datos.enfms,
          children: [
            { name: "Si", value: datos.enfms ? 1 : 0, itemStyle: { color: datos.enfms ? 'red' : '' } },
            { name: "No", value: datos.enfms ? 0 : 1 }
          ]
        },
        {
          name: "Tiene arrimia", collapsed: !datos.arritmia,
          children: [
            { name: "Si", value: datos.arritmia ? 1 : 0, itemStyle: { color: datos.arritmia ? 'red' : '' } },
            { name: "No", value: datos.arritmia ? 0 : 1 }
          ]
        }
      ]
    };
  }
}