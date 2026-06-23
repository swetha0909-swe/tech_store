// =============================
// PRODUCT CONTAINER
// =============================

const productContainer = document.getElementById("featuredProducts");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let allProducts = [];

// =============================
// LOAD PRODUCTS
// =============================

async function loadProducts(){

    try{

        const response = await fetch("data/products.json");

        const products = await response.json();

        allProducts = products;

        displayProducts(products);

    }

    catch(error){

        console.log("Error Loading Products");

    }

}

loadProducts();

const categoryFilter=document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener("change",()=>{

const category=categoryFilter.value;

if(category==="All"){

displayProducts(allProducts);

}

else{

const filtered=allProducts.filter(product=>product.category===category);

displayProducts(filtered);

}

});

}

// =============================
// DISPLAY PRODUCTS
// =============================

function displayProducts(products){

    productContainer.innerHTML="";

    products.forEach(product=>{

        productContainer.innerHTML +=`

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <h4>⭐ ${product.rating}</h4>

            <button onclick="addToCart(${product.id})">

                Add to Cart

            </button>

        </div>

        `;

    });

}

// =============================
// SEARCH
// =============================

searchBtn.addEventListener("click",searchProducts);

searchInput.addEventListener("keyup",(e)=>{

    if(e.key==="Enter"){

        searchProducts();

    }

});

function searchProducts(){

    const keyword=searchInput.value.toLowerCase();

    const filtered=allProducts.filter(product=>

        product.name.toLowerCase().includes(keyword)

    );

    displayProducts(filtered);

}

// =============================
// ADD TO CART
// =============================

function addToCart(id){

    const product=allProducts.find(item=>item.id===id);

    let cart=JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart",JSON.stringify(cart));

    alert(product.name+" added to cart.");

}