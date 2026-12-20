import { Component, computed, signal } from '@angular/core';

type product =
  {
    id:number;
    name:string;
    img:string;
    price:number;
    quantity:number;
  }


@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  products =signal<product[]>([
    {
      id:1,
      name:'Black Wireless Headphone',
      img:'Black-Wireless-Headphone.jpeg',
      price:85,
      quantity:0
    },
    {
      id:2,
      name:'Mechanical Keyboard',
      img:'Mechanical-Keyboard.jpeg',
      price:145,
      quantity:0
    },
    {
      id:3,
      name:'Wireless Mouse',
      img:'Wireless-Mouse.jpeg',
      price:45,
      quantity:0
    },
    {
      id:4,
      name:'Digital Power Bank',
      img:'Digital-Power-Bank.jpeg',
      price:180,
      quantity:0
    },

    {
      id:5,
      name:'Smart Watch',
      img:'Smart-Watch.jpeg',
      price:160,
      quantity:0
    },
    {
      id:6,
      name:'Portable Speaker',
      img:'Portable-Speaker.jpeg',
      price:110,
      quantity:0
    },
    {
      id:7,
      name:'Wireless Earbuds Case',
      img:'Wireless-Earbuds-Case.jpeg',
      price:75,
      quantity:0
    },
    {
      id:9,
      name:'Portable NVMe SSD',
      img:'Portable-NVMe-SSD.jpeg',
      price:130,
      quantity:0
    },
    {
      id:10,
      name:'Handheld Gaming Console',
      img:'Handheld-Gaming-Console.jpeg',
      price:490,
      quantity:0
    },
    {
      id:11,
      name:'Compact Camera Drone',
      img:'Compact-Camera-Drone.jpeg',
      price:540,
      quantity:0
    },
  ]);
  isSelected:string="Home";

  updateActiveOfNav(ele:string){
    this.isSelected=ele;
  }
  totalItems=computed(()=>{
    return this.products().reduce((total,item)=> total+item.quantity,0);
  });

  totalPrice=computed(()=>{
    return this.products().reduce((total,product)=>{
      return total+product.quantity*product.price;
    },0);
  })

  addProduct(productId:number){
    this.products.update((val)=>{
      return val.map((product)=>{
        if(product.id==productId){
         product.quantity++;
          return product;
        }else{
          return product;
        }
      })

    })
  }

  removeProduct(productId:number){
    this.products.update((val)=>{
      return val.map((product)=>{
        if(product.id==productId && product.quantity>0){
         product.quantity--;
          return product;
        }else{
          return product;
        }
      })

    })
  }

}

