export interface Procedimientos {
    id:number;
    idexpediente?:number;
    dio_desc_dai?: number;
    fecha_desc?: Date;
    n_desc?: number;
    cambio_med?: number;
    aumento_dosis_med?: number;
    fecha_sig_desc?: Date;
    resincronizador?: number;
    fec_coloc_disp?: Date;
    tiempo_ent_dx_coloc?: number;
    rechazo_trans?: number;
    biopsia_mio?: number;
    cuantas_bio?: number;
    arrimias?: number;
    tipos_arrimia?: number;
    evidencia_holter?: number;
    tv?: number;
    tv_ev_holter?: number;
    fv?: number;
    fv_ev_holter?: number;
    fv_tv_manejo?: number;
    sincope?: number;
    evento_maligno?: number;
    secuelas?: number;
    observaciones?: string;
}
