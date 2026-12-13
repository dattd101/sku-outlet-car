export interface Car { id:string; sku:string; name:string; category:string; price:number|null; engine:string; power:string; transmission:string; seats:number|null; fuel:string; image:string }
export interface Brand { name:string; slug:string; total:number; country:string }
export interface Category extends Brand { products:Car[] }
