export interface Medicamentos {
    id:number;
    expediente?: number; // Foreign key to Expediente, usually represented as a number
    tipo?: string; // Optional field (nullable in Django)
    nombre?: string; // Optional field
    dosis?:string;
}

