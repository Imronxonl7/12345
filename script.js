//1-Masala

// let n = 6
// function getSum(n){
//     let sum  = 0
//     for(let i = 1; i <= n; i++){
//         sum += i * (n - i + 1)    
//     }
//     return sum
// }
// console.log(getSum(n));

//====================

//2-Masala

// let arr = ["Dilshod", "Asror", "Muhammadali", "Zuxra"];

//====================

//3-Masala

// let arr = [3, 9, 10, 12, 18, 25, 30, 0]
// let n = 6;
// function getDividers(arr, n){
//     let res = []
//   for(let el of arr){
//     if(el % 6 == 0){
//         res.push(el)
//     }   
//   }
//   return res
// }

// console.log(getDividers(arr, n));

//====================

//4-Masala

// let str = "Dilshod Developer Is Frontend Engineer";
 
// function checkWordCapitalize(str){
//     for(let el of str){
//         console.log(el);
//     }
// }
// console.log(checkWordCapitalize(str));

//====================

//5-Masala

// const products = [
//   { name: 'Phone', price: 500, discount: 10, description: 'Smartphone' },
//   { name: 'Laptop', price: 1500, discount: 5, description: 'Gaming laptop' },
//   { name: 'Phone', price: 500, discount: 10, description: 'Smartphone' }, // takror
//   { name: 'Tablet', price: 300, discount: 15, description: 'Android tablet' },
//   { name: 'Laptop', price: 1500, discount: 5, description: 'Gaming laptop' }, // takror
//   { name: 'Watch', price: 200, discount: 0, description: 'Smartwatch' },
//   { name: 'Headphones', price: 100, discount: 20, description: 'Wireless headphones' },
//   { name: 'Camera', price: 800, discount: 10, description: 'DSLR camera' },
//   { name: 'Watch', price: 200, discount: 0, description: 'Smartwatch' }, // takror
//   { name: 'Monitor', price: 350, discount: 5, description: '24 inch monitor' },
//   { name: 'Keyboard', price: 80, discount: 5, description: 'Mechanical keyboard' },
//   { name: 'Mouse', price: 50, discount: 0, description: 'Wireless mouse' },
//   { name: 'Camera', price: 800, discount: 10, description: 'DSLR camera' }, // takror
//   { name: 'Tablet', price: 300, discount: 15, description: 'Android tablet' }, // takror
//   { name: 'Speakers', price: 120, discount: 10, description: 'Bluetooth speakers' }
// ];
// let res = products.filter((el) => el.discount > 0)
// console.log(res);

//====================

//6-Masala

// const products = [
//   { id: 1, name: 'Bike', price: 100 },
//   { id: 2, name: 'TV', price: 400 },
//   { id: 3, name: 'Album', price: 800 },
//   { id: 4, name: 'Book', price: 600 },
//   { id: 5, name: 'Phone', price: 500 },
//   { id: 6, name: 'Computer', price: 1000 },
//   { id: 7, name: 'Skate', price: 300 },
//   { id: 8, name: 'Keyboard', price: 200 },
//   { id: 9, name: 'Bottle', price: 700 },
// ];
// function increaseProductPrice(products, id ,n){
//     let res = products.map((el) =>{
//         if(el.id == id){
//             el.price *=  (1 + n / 100 )
//         }
//         return el
//     })
//     return res
// }
// console.log(increaseProductPrice(products, 6 ,20));

//====================

//7-Masala

// const products = [
//   { id: 1, name: 'Bike', price: 100 },
//   { id: 2, name: 'TV', price: 400 },
//   { id: 3, name: 'Album', price: 800 },
//   { id: 4, name: 'Book', price: 600 },
//   { id: 5, name: 'Phone', price: 500 },
//   { id: 6, name: 'Computer', price: 1000 },
//   { id: 7, name: 'Skate', price: 300 },
//   { id: 8, name: 'Keyboard', price: 200 },
//   { id: 9, name: 'Bottle', price: 700 },
// ];
// function deleteProducts(id1, id2, id3){
//   let res = products.map((el) =>{
//     console.log(el);
        
//   })
// }
// console.log(deleteProducts(4 , 6 , 9));
