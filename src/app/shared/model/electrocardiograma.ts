export interface Electrocardiograma {
    id: number;
    edad: number;
    fc: number; // Frecuencia cardíaca
    qrs: number;
    pr: number;
    qt_dii: number;
    qtc_dii: number;
    tpe_v4: number;
    tpec_v4: number;
    tpecqtc: number;
    t_normal: number;
    st_normal: number;
    qt_mas_prolong: number;
    cual_deriv: number;
    observaciones: string;
    fecha: string;
    expediente: number;
    imagenes: ImagenElectrocardiograma[];
}

export interface ImagenElectrocardiograma {
    id: number;
    imagen: string;
}
