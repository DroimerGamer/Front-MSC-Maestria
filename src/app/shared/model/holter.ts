export interface Holter {
    id:number;
    idexpedientes: number; // Foreign key to Expediente, usually represented as a number
    tiene_holter?: boolean; // Optional field (nullable in Django)
    p_arritmias?: number; // Optional field
    extrasistoles?: number; // Optional field
    porc_ea?: number; // Optional field
    ext_vent?: number; // Optional field
    porc_ev?: number; // Optional field
    dupl_au?: number; // Optional field
    bigeminismo_au?: number; // Optional field
    dupl_ven?: number; // Optional field
    bigeminismo_ven?: number; // Optional field
    taq_vent?: number; // Optional field
    fibri_vent?: number; // Optional field
    pausas_no?: number; // Optional field
    pausas_1_5?: number; // Optional field
    pausas_2?: number; // Optional field
    pausa_m_larga?: number; // FloatField in Django, represented as a number (float)
    bav_no?: number; // Optional field
    bav_1?: number; // Optional field
    bav_2g1?: number; // Optional field
    bav_2g2?: number; // Optional field
    bav_3g?: number; // Optional field
    prueb_viskin?: number; // Optional field
    viskin_positivo?: number; // Optional field
    qtc_fc_min?: number; // Optional field
    qtc_fc_prom?: number; // Optional field
    qtc_fc_max?: number; // Optional field
    observaciones?: string; // TextField in Django, represented as a string
}
