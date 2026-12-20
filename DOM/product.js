
// let div=document.createElement("div")


// div.innerHTML="<h4>Hello dosto</h4>"

// let select=document.querySelector(".info")

// console.log(select)
// select.append(div)
// console.log(div)
const mobiles= [
  {
    id: 1,
    brand: "Apple",
    model: "iPhone 15",
    price: 69900,
    ram: "6GB",
    storage: "128GB",
    color: "Black"
  },
  {
    id: 2,
    brand: "Samsung",
    model: "Galaxy S23",
    price: 59999,
    ram: "8GB",
    storage: "128GB",
    color: "Green"
  },
  {
    id: 3,
    brand: "OnePlus",
    model: "OnePlus 12",
    price: 64999,
    ram: "12GB",
    storage: "256GB",
    color: "Black"
  },
  {
    id: 4,
    brand: "Realme",
    model: "Realme 12 Pro",
    price: 25999,
    ram: "8GB",
    storage: "128GB",
    color: "Blue"
  },
  {
    id: 5,
    brand: "Xiaomi",
    model: "Redmi Note 13",
    price: 17999,
    ram: "6GB",
    storage: "128GB",
    color: "White"
  },
  {
    id: 6,
    brand: "Vivo",
    model: "Vivo V30",
    price: 33999,
    ram: "8GB",
    storage: "128GB",
    color: "Green"
  },
  {
    id: 7,
    brand: "Oppo",
    model: "Oppo Reno 11",
    price: 29999,
    ram: "8GB",
    storage: "128GB",
    color: "Blue"
  },
  {
    id: 8,
    brand: "Motorola",
    model: "Moto Edge 50",
    price: 27999,
    ram: "8GB",
    storage: "256GB",
    color: "Black"
  },
  {
    id: 9,
    brand: "Nothing",
    model: "Phone 2",
    price: 39999,
    ram: "12GB",
    storage: "256GB",
    color: "White"
  },
  {
    id: 10,
    brand: "Poco",
    model: "Poco X6 Pro",
    price: 26999,
    ram: "8GB",
    storage: "256GB",
    color: "Yellow"
  }
];


let select = document.querySelector("#Products-list");

mobiles.forEach((item) => {
  let card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="left">
      <img src="https://th.bing.com/th/id/OIP.oW8pDX4RmiBgsxv3g4vLVAHaNK?r=0&pid=CanonicalCanvas" alt="${item.model}">
    </div>
    <div class="right">
      <span class="brand">${item.brand}</span>
      <h3>${item.model}</h3>
    
      <p><b>RAM:</b> ${item.ram}</p>
      <p><b>Storage:</b> ${item.storage}</p>
      <p><b>Color:</b> ${item.color}</p>
     
    </div>
  `;

  select.appendChild(card);
});