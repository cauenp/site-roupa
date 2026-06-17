/* =====================================================
   ARENA JERSEYS
   SCRIPT.JS PREMIUM
===================================================== */

/* ===========================
PRODUTOS
=========================== */

const products = [
    {
        id: 1,
        name: "Camisa Santos 2026",
        team: "Santos",
        category: "Brasileirão",
        price: 249.90,
        image: "https://imgs.search.brave.com/Za-WLnSeSICQWthgxWDIpiNFoLBkPj0HHEkHTnrnBuE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWFudG9zZG9m/dXRlYm9sLmNvbS5i/ci93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NS8wNC9DYW1pc2Et/cmVzZXJ2YS1kby1T/YW50b3MtRkMtMjAy/NS0yMDI2LWUtcmV2/ZWxhZGEtcGVsYS1V/bWJyby01LmpwZw"
    },

    {
        id: 2,
        name: "Camisa Flamengo 2026",
        team: "Flamengo",
        category: "Brasileirão",
        price: 269.90,
        image: "https://lojaflamengo.vtexassets.com/arquivos/ids/189266/1DDD5DCCB14CEF83F6DC40F720A958E4_725dec3f-4439-4369-a888-1ebdb3a07c5f_image-removebg-preview---2026-01-15T214706.966.png?v=639154229137170000"
    },

    {
        id: 3,
        name: "Camisa Palmeiras 2026",
        team: "Palmeiras",
        category: "Brasileirão",
        price: 259.90,
        image: "https://imgs.search.brave.com/Ras27p6NSGfSrd9tTmN5x-ZsiLSstKNWMw_59qocduM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucHVtYS5jb20v/aW1hZ2UvdXBsb2Fk/L2ZfYXV0byxxX2F1/dG8sd182MDAsYl9y/Z2I6RkFGQUZBL2ds/b2JhbC83ODcyMDgv/OTkvZm5kL0JSQS9m/bXQvcG5n"
    },

    {
        id: 4,
        name: "Camisa Corinthians 2026",
        team: "Corinthians",
        category: "Brasileirão",
        price: 249.90,
        image: "https://imgs.search.brave.com/hHnCWPCagFBPsz3E1KAMjpZgCko_hLM30cdWCjehdgY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtbWFudG9zZG9m/dXRlYm9sLnNmbzIu/ZGlnaXRhbG9jZWFu/c3BhY2VzLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNi8w/NC8wODA5NDgxMS9D/YW1pc2EtdGl0dWxh/ci1kby1Db3JpbnRo/aWFucy0yMDI2LTIw/MjctTmlrZS1raXQt/MS5qcGc"
    },

    {
        id: 5,
        name: "Camisa Real Madrid",
        team: "Real Madrid",
        category: "Europa",
        price: 399.90,
        image: "https://imgs.search.brave.com/2jX6e44xs3Sgb3HnyeQCqhx5tkGlXN9j5pxRS4pm-WA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudGNkbi5jb20u/YnIvaW1nL2ltZ19w/cm9kLzMxMTg0MC9j/YW1pc2FfYWRpZGFz/X3JlYWxfbWFkcmlk/X2hvbWVfMjAyNl9i/cmFuY2FfNF8yMDI1/MDgyNTEzMzAyNV9m/MjhiZTYwNWJkMDQu/anBn"
    },

    {
        id: 6,
        name: "Camisa Barcelona",
        team: "Barcelona",
        category: "Europa",
        price: 399.90,
        image: "https://imgcentauro-a.akamaihd.net/1024x1024/99739TTKA7.jpg"
    },

    {
        id: 7,
        name: "Camisa Manchester City",
        team: "Manchester City",
        category: "Europa",
        price: 429.90,
        image: "https://http2.mlstatic.com/D_NQ_NP_835857-MLB107782131622_032026-O.webp"
    },

    {
        id: 8,
        name: "Camisa Brasil",
        team: "Brasil",
        category: "Seleção",
        price: 449.90,
        image: "https://acdn-us.mitiendanube.com/stores/001/055/309/products/co43ce1-8d27acd670c70c08ae17742760824704-1024-1024.webp"
    }
];

/* ===========================
VARIÁVEIS
=========================== */

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

const productsGrid =
document.getElementById("productsGrid");

const cartCount =
document.getElementById("cartCount");

const cartItems =
document.getElementById("cartItems");

const searchInput =
document.getElementById("searchInput");

const cartBtn =
document.getElementById("cartBtn");

const cartSidebar =
document.getElementById("cartSidebar");

const closeCart =
document.getElementById("closeCart");

/* ===========================
RENDERIZAR PRODUTOS
=========================== */

function renderProducts(productsArray) {

    productsGrid.innerHTML = "";

    productsArray.forEach(product => {

        const isFavorite =
        favorites.includes(product.id);

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

        <div class="product-image">

            <img src="${product.image}">

            <button
            class="favorite"
            onclick="toggleFavorite(${product.id})">

                ${isFavorite ? "❤️" : "🤍"}

            </button>

        </div>

        <div class="product-info">

            <span class="custom">
                Personalize
            </span>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <strong>
                R$ ${product.price.toFixed(2)}
            </strong>

            <button
            class="buy-btn"
            onclick="addToCart(${product.id})">

                Adicionar ao Carrinho

            </button>

        </div>

        `;

        productsGrid.appendChild(card);

    });

}

/* ===========================
CARRINHO
=========================== */

function addToCart(id) {

    const product =
    products.find(
        p => p.id === id
    );

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

}

function updateCart() {

    cartCount.textContent =
    cart.length;

    if(!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        const li =
        document.createElement("li");

        li.innerHTML = `

        <strong>
        ${item.name}
        </strong>

        <br>

        R$ ${item.price.toFixed(2)}

        <br>

        <button
        onclick="removeItem(${index})">

            Remover

        </button>

        `;

        cartItems.appendChild(li);

    });

    const totalElement =
    document.querySelector(
        ".cart-footer h3"
    );

    if(totalElement){

        totalElement.innerHTML =
        `Total: R$ ${total.toFixed(2)}`;

    }

}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

}

function checkout(){

    if(cart.length === 0){

        alert(
            "Seu carrinho está vazio!"
        );

        return;
    }

    alert(
        "Compra realizada com sucesso!"
    );

    cart = [];

    localStorage.removeItem("cart");

    updateCart();

}

/* ===========================
FAVORITOS
=========================== */

function toggleFavorite(id){

    if(favorites.includes(id)){

        favorites =
        favorites.filter(
            fav => fav !== id
        );

    }else{

        favorites.push(id);

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    renderProducts(products);

}

/* ===========================
BUSCA
=========================== */

searchInput.addEventListener(
    "keyup",
    e => {

        const value =
        e.target.value.toLowerCase();

        const filtered =
        products.filter(product =>

            product.name
            .toLowerCase()
            .includes(value)

        );

        renderProducts(filtered);

    }
);

/* ===========================
ORDENAÇÃO
=========================== */

const sortSelect =
document.getElementById(
    "sortSelect"
);

sortSelect.addEventListener(
    "change",
    function(){

        let sorted =
        [...products];

        switch(this.value){

            case "name":

                sorted.sort(
                    (a,b)=>
                    a.name.localeCompare(b.name)
                );

            break;

            case "low":

                sorted.sort(
                    (a,b)=>
                    a.price - b.price
                );

            break;

            case "high":

                sorted.sort(
                    (a,b)=>
                    b.price - a.price
                );

            break;
        }

        renderProducts(sorted);

    }
);

/* ===========================
FILTROS
=========================== */

const checkboxes =
document.querySelectorAll(
    ".filter-group input"
);

checkboxes.forEach(box=>{

    box.addEventListener(
        "change",
        filterProducts
    );

});

function filterProducts(){

    let selected = [];

    checkboxes.forEach(box=>{

        if(box.checked){

            selected.push(
                box.parentElement
                .textContent
                .trim()
            );

        }

    });

    if(selected.length === 0){

        renderProducts(products);

        return;
    }

    const filtered =
    products.filter(product =>

        selected.includes(
            product.team
        ) ||

        selected.includes(
            product.category
        )

    );

    renderProducts(filtered);

}

/* ===========================
ABRIR CARRINHO
=========================== */

cartBtn.addEventListener(
    "click",
    ()=>{

        cartSidebar.classList.add(
            "active"
        );

    }
);

closeCart.addEventListener(
    "click",
    ()=>{

        cartSidebar.classList.remove(
            "active"
        );

    }
);

/* ===========================
ESC
=========================== */

document.addEventListener(
    "keydown",
    e=>{

        if(e.key === "Escape"){

            cartSidebar.classList.remove(
                "active"
            );

        }

    }
);

/* ===========================
CLIQUE FORA
=========================== */

document.addEventListener(
    "click",
    e=>{

        if(
            cartSidebar.classList.contains(
                "active"
            ) &&
            !cartSidebar.contains(e.target) &&
            !cartBtn.contains(e.target)
        ){

            cartSidebar.classList.remove(
                "active"
            );

        }

    }
);

/* ===========================
ANIMAÇÃO SCROLL
=========================== */

const observer =
new IntersectionObserver(

entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = 1;
            entry.target.style.transform =
            "translateY(0)";

        }

    });

},
{
    threshold:.1
}

);

function observeCards(){

    document
    .querySelectorAll(
        ".product-card"
    )
    .forEach(card=>{

        card.style.opacity = 0;
        card.style.transform =
        "translateY(20px)";

        card.style.transition =
        ".4s";

        observer.observe(card);

    });

}

/* ===========================
INICIALIZAÇÃO
=========================== */

renderProducts(products);

updateCart();

setTimeout(
    observeCards,
    100
);

console.log(
    "Arena Jerseys carregada!"
);