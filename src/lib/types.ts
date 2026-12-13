export interface Car { sku:string; name:string; category:string; price:number; engine:string; power:string; transmission:string; seats:number; fuel:string; image:string }
export interface Brand { name:string; slug:string; total:number }
export interface Category extends Brand { products:Car[] }
