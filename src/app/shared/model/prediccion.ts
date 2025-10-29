export interface Prediccion {
    fecha: Date;
    id: number; 
    fc: number;
    qt: number;
    qtc: number;
    p_bg: boolean; 
    av_fb: boolean; 
    sincope: boolean; 
    acfisica: boolean; 
    estres: boolean; 
    apulso: boolean; 
    reanimacion: boolean; 
    taquiarritmia: boolean; 
    hisfam: boolean; 
    hisenf: boolean; 
    diagmsc: boolean;
    mutaciongen: boolean; 
    mscprevia: boolean; 
    expediente_id: number; 
    prediccionecg: number; 
    predicciongen: number; 
  }