export interface Product {
    id?:string;
    name?:string;
    category?:string;
    watts?:number;
    cct?:string;
    application?:string;
    imageUrl?:string;
    desc?:string;
    life?:string;
    features?:string;
    specifications?:ProductFeatures;
}
export interface ProductFeatures{
    cct:string;
    wattage:string;
    cri:string;
    colorTemperature:string;
    ipRating:string;
    lumens:string;
    warranty:string;
}
export interface USER {
    name:string;
    email:string;
    password:string;
}
export interface Category {
    name:string;
    sku?:string;
    slug?:string;
    summary?:string;
    description?:string;
    isPublished?:string;
    status?:string;
}
export interface Applications {
  name: string;
  summary?: string;
  description?: string;
  isPublished?: string;
  status?: string;
}
export interface Wattage {
  name: string;
  summary?: string;
  range?:Range;
  description?: string;
  measurement?:string;
  status?: string;
}
export interface ColorTemperature {
  name: string;
  summary?: string;
  range?:Range;
  description?: string;
  measurement?: string;
  status?: string;
}
export interface Range {
    min:number;
    max:number;
}
export interface ROLE {
    name:string;
}
export interface PERMISSION {
    name:string;
}

export interface ProductList {
  items: Product[];
  limt: number;
  page: number;
  total: number;
}
export type LOGIN=Pick<USER, 'email' | 'password'>
export type REGISTER=Pick<USER,'name'|'email'|'password'>
