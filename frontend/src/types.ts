// src/types.ts
export interface Pet {
    id: number;
    name: string;
    species: string;
    breed: string | null;
    is_active: boolean;
  }
  
export interface PetFormData {
    name: string;
    species: string;
    breed: string;
}

export interface StatData {
    name: string;
    value: number;
    [key: string]: any;
  }
  
export  interface Props {
    data: StatData[];
  }