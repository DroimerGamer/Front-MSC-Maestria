export interface Expediente {
    id:number;
    paciente : number;
    hospref : number;
    idinterno : string;
    registro : string;
    f_1a_him : string;
    dx_prenatal : number;
    sintomas : number,
    f_ini_sint : string;
    edad_meses_sint : number;
    dx_otro_hosp : number;
    fec_dx_otro_hosp : string;
    edad_al_dx : number;
    fec_cam_diag : string;
    years_seg : number;
    ult_rev_mod : string;
    fec_ult_rev : string;
    years_seg_total : number;
    ant_fam_msc : number;
    ant_fam_sqtl : number;
    sordera_cong : number;
    sincope : number;
    parada_card_sub : number;
    sincope_des_dx : number;
    n_sincope_des_dx : number;
    trigger_sinc_des_diag : number;
    tomaba_tx_des_diag : number;
    medicamento : number;
}
