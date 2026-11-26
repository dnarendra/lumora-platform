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
export interface User {
    name:string;
    email:string;
    password:string;
}