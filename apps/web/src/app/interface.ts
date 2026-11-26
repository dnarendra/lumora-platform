export interface Product {
    id?:string;
    name?:string;
    category?:string;
    watts?:number;
    cct?:string;
    application?:string;
    image?:string;
    desc?:string;
    life?:string;
    features?:string;
}
export interface USER {
    name:string;
    email:string;
    password:string;
}
export interface CATEGORY {
    name:string;
    sku?:string;
    slug?:string;
    isPublished?:string;
    status?:string;
}
export interface ROLE {
    name:string;
}
export interface PERMISSION {
    name:string;
}
export type LOGIN=Pick<USER, 'email' | 'password'>
export type REGISTER=Pick<USER,'name'|'email'|'password'>
