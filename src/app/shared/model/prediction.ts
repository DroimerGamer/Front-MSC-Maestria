export interface Predictions {
    id:number;
    fecha: Date;
    edad: number;
    fc: number;
    qtc: number;
    brugada: boolean;
    av: boolean;
    sincope: boolean;
    ejercicio: boolean;
    sobresalto: boolean;
    aupulso: boolean;
    reanimacion: boolean;
    arritmia: boolean;
    histofammsc: boolean;
    historiamsc: boolean;
    histenfmsc: boolean;
    enfms: boolean;
    mutacion: boolean;
    riskecg: number;
    diagnostico: number;
    expediente: number; 
  }