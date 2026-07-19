const products = [

{
name:"Laptop",
category:"Electronics",
price:55000,
rating:"⭐ 4.8",
image:"laptop.jpg"
},

{
name:"Smartphone",
category:"Electronics",
price:25000,
rating:"⭐ 4.7",
image:"phone.jpg"
},

{
name:"Headphones",
category:"Electronics",
price:3000,
rating:"⭐ 4.5",
image:"headphones.jpg"
},

{
name:"Jeans",
category:"Fashion",
price:1500,
rating:"⭐ 4.3",
image:"jeans.jpg"
},

{
name:"Shoes",
category:"Fashion",
price:2500,
rating:"⭐ 4.6",
image:"shoes.jpg"
},

{
name:"T-Shirt",
category:"Fashion",
price:800,
rating:"⭐ 4.2",
image:"tshirt.jpg"
},

{
name:"JavaScript Book",
category:"Books",
price:700,
rating:"⭐ 4.9",
image:"jsbook.jpg"
},

{
name:"Python Book",
category:"Books",
price:900,
rating:"⭐ 4.8",
image:"pythonbook.jpg"
}

];

let favorites =
JSON.parse(localStorage.getItem("favorites"))
|| [];

const productsContainer =
document.getElementById("products");

const favoritesContainer =
document.getElementById("favorites");

function displayProducts(data){

productsContainer.innerHTML="";

data.forEach(product=>{

let card =
document.createElement("div");

card.classList.add("card");

card.innerHTML = `
<img src="${product.image}">

<div class="card-content">

<span class="badge">
Popular
</span>

<h3>${product.name}</h3>

<p>${product.category}</p>

<p class="price">
₹${product.price}
</p>

<p class="rating">
${product.rating}
</p>

<button
onclick="addFavorite('${product.name}')">

❤️ Add to Favorites

</button>

</div>
`;

productsContainer.appendChild(card);

});

}

function addFavorite(name){

let product =
products.find(
p => p.name === name
);

if(!favorites.some(
f => f.name === name
)){

favorites.push(product);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

displayFavorites();
}
}

function displayFavorites(){

favoritesContainer.innerHTML="";

favorites.forEach(product=>{

let card =
document.createElement("div");

card.classList.add("card");

card.innerHTML = `
<img src="${product.image}">

<div class="card-content">

<h3>${product.name}</h3>

<p class="price">
₹${product.price}
</p>

</div>
`;

favoritesContainer.appendChild(card);

});
}

function filterProducts(){

let search =
document
.getElementById("search")
.value
.toLowerCase();

let category =
document
.getElementById("category")
.value;

let sort =
document
.getElementById("sort")
.value;

let filtered =
products.filter(product =>

product.name
.toLowerCase()
.includes(search)

&&

(
category === "all"
||
product.category === category
)

);

if(sort==="low"){
filtered.sort(
(a,b)=>a.price-b.price
);
}

if(sort==="high"){
filtered.sort(
(a,b)=>b.price-a.price
);
}

displayProducts(filtered);
}

document
.getElementById("search")
.addEventListener(
"input",
filterProducts
);

document
.getElementById("category")
.addEventListener(
"change",
filterProducts
);

document
.getElementById("sort")
.addEventListener(
"change",
filterProducts
);

displayProducts(products);
displayFavorites();