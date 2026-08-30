//Header Search Input Hide/Show
const searchBtn = document.querySelector(".searchBtn");
const inputSearch = document.querySelector(".inputSearch");
searchBtn.addEventListener("click", () => {
    inputSearch.classList.toggle("hide");
});
//Navigation Links Hide/Show
const burgerBtn = document.querySelector(".burgerBtn");
const navbar = document.querySelector(".navbar");
burgerBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    if (navbar.classList.contains("active")) {
        burgerBtn.textContent = "✖"; 
    } else {
        burgerBtn.textContent = "☰"; 
    }
});
//Back To Top Button
const back_to_top = document.querySelector(".back-to-top");
back_to_top.classList.add("hide");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        back_to_top.classList.remove("hide");
    } else {
        back_to_top.classList.add("hide");
    }
});
back_to_top.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
//Cart Button Behavior
const shopping_cart_section = document.querySelector(".shopping-cart-section");
const cart_btn = document.querySelector(".cartBtn");
cart_btn.addEventListener("click", () => {
    shopping_cart_section.scrollIntoView({
        behavior: "smooth"
    });
});
//Shop Now Button Behavior
const product_section = document.querySelector(".product-section");
const shopNowBtn = document.querySelector(".shopNowBtn");
shopNowBtn.addEventListener("click", () => {
    product_section.scrollIntoView({
        behavior: "smooth"
    });
});
//Sorting Add To Cart and Filtering Logic / Main Concepts
let cart = [];
const addToCartBtns = document.querySelectorAll(".addToCartBtn");
const cartSection = document.querySelector("#cart");
const cartMessage = document.querySelector(".cart-message");
const dealsBtns = document.querySelectorAll(".ctaBtn");
// ==========================================
// CLAIM DEAL BUTTON
// ==========================================
dealsBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const dealCard = e.target.closest(".deal-card") || e.target.closest(".card");
        if (dealCard) {
            const title = dealCard.querySelector("h3") ? dealCard.querySelector("h3").textContent.trim() : "Special Deal";
            const priceElement = dealCard.querySelector(".price") || dealCard.querySelector("p");
            const priceText = priceElement ? priceElement.textContent : "0";
            const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
            const imageSrc = dealCard.querySelector("img") ? dealCard.querySelector("img").src : "";
            const dealId = btn.dataset.id || title.toLowerCase().replace(/\s+/g, '-');
            const existingItem = cart.find(item => item.id === dealId || item.name === title);
            if (existingItem) {
                existingItem.quantity += 1; 
            } else {
                cart.push({
                    id: dealId,
                    name: title,
                    price: price,
                    image: imageSrc,
                    quantity: 1
                });
            }
            updateCartUI();
        }
        if (cartSection) {
            cartSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});
//Validate Form / Validate Email
const count = document.querySelector(".count");
const form = document.querySelector(".form");
const inputEmail = document.querySelector(".inputEmail");
const message = document.querySelector(".message");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (inputEmail) {
    inputEmail.addEventListener("input", () => {
        validateEmail();
    });
}
//Function To Check Validation Of Email
function validateEmail() {
    const email = inputEmail.value.trim();
    const emailISValid = email !== "" && emailRegex.test(email);
    if (emailISValid) {
        message.textContent = "";
        message.classList.remove("error");
        return true;
    } else {
        message.textContent = "Please enter a valid email";
        message.classList.add("error");
        return false;
    }
}
//Form Submitting Error Checking
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailOk = validateEmail();
        if (emailOk) {
            message.textContent = "Form Submitted! Form Cleared.";
            message.classList.add("success");
            message.classList.remove("error");
            inputEmail.value = "";
        } else {
            message.textContent = "Please enter a valid email";
            message.classList.add("error");
            message.classList.remove("success");
        }
    });
}
//Intersection Observer To Highlight Links
const sections = document.querySelectorAll(".section");
const nav_links = document.querySelectorAll(".nav-links a");
const options = {
    threshold: 0.1
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("display");
            nav_links.forEach(link => { link.classList.remove("show"); });
            const id = entry.target.getAttribute("id");
            const active_link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (active_link) {
                active_link.classList.add("show");
            }
        }
    });
}, options);
sections.forEach(section => {
    observer.observe(section);
});
// ==========================================
// COMBINED SEARCH + CATEGORY FILTERING
// ==========================================
const noFoundMessage = document.querySelector(".noFoundMessage");
const home_section = document.querySelector(".hero-section");
const category_section = document.querySelector(".category-section");
const inputSearchs = document.querySelectorAll(".inputSearch");
const product_sections = document.querySelectorAll(".product-card");
const inputCategory = document.querySelector(".inputCategory");
const categoryBtns = document.querySelectorAll(".categoryCard");
function filterProducts() {
    let searchItem = "";
    inputSearchs.forEach(input => {
        if (input.value.trim() !== "") {
            searchItem = input.value.toLowerCase().trim();
        }
    });
    const selectedCategory = inputCategory ? inputCategory.value : "all";
    let hasmatch = false;
    if (searchItem.length > 0) {
        if (home_section) home_section.classList.add("hide");
        if (category_section) category_section.classList.add("hide");
    } else {
        if (home_section) home_section.classList.remove("hide");
        if (category_section) category_section.classList.remove("hide");
    }
    product_sections.forEach(card => {
        const titleText = card.querySelector("h3")?.textContent.toLowerCase().trim() || "";
        const paraText = card.querySelector("p")?.textContent.toLowerCase().trim() || "";
        const cardCategory = card.dataset.category;
        const matchesSearch = searchItem === "" || titleText.includes(searchItem) || paraText.includes(searchItem);
        const matchesCategory = selectedCategory === "all" || selectedCategory === "select" || cardCategory === selectedCategory;
        if (matchesSearch && matchesCategory) {
            card.classList.remove("hide");
            hasmatch = true;
        } else {
            card.classList.add("hide");
        }
    });
    if (noFoundMessage) {
        if (hasmatch) {
            noFoundMessage.classList.add("hide");
        } else {
            noFoundMessage.classList.remove("hide");
        }
    }
}
inputSearchs.forEach(search => {
    search.addEventListener("input", filterProducts);
});

if (inputCategory) {
    inputCategory.addEventListener("change", filterProducts);
}
categoryBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const selectedCategory = e.currentTarget.dataset.category;
        categoryBtns.forEach(button => { button.classList.remove("highlight"); });
        btn.classList.add("highlight");
        if (inputCategory) {
            inputCategory.value = selectedCategory;
        }
        filterProducts();
    });
});
// ==========================================
// SORTING
// ==========================================
const inputSort = document.querySelector(".inputSort");
const products = document.querySelector(".products");
if (inputSort && products) {
    inputSort.addEventListener("change", (e) => {
        const selectedSort = e.target.value;
        const data = Array.from(product_sections);
        data.sort((a, b) => {
            const priceA = parseFloat(a.dataset.price);
            const priceB = parseFloat(b.dataset.price);
            const idA = parseFloat(a.dataset.id);
            const idB = parseFloat(b.dataset.id);
            const nameA = a.dataset.name;
            const nameB = b.dataset.name;

            if (selectedSort === "default") {
                return idA - idB;
            } else if (selectedSort === "low") {
                return priceA - priceB;
            } else if (selectedSort === "high") {
                return priceB - priceA;
            } else if (selectedSort === "atoz") {
                return nameA.localeCompare(nameB);
            } else if (selectedSort === "ztoa") {
                return nameB.localeCompare(nameA);
            }
        });
        data.forEach(fullCard => {
            products.appendChild(fullCard);
        });
    });
}
// ==========================================
// CART FUNCTIONALITY
// ==========================================
addToCartBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        const cardImg = card.querySelector("img").src;
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                image: cardImg,
                quantity: 1
            });
        }
        updateCartUI();
    });
});
function updateCartUI() {
    if (!cartSection) return;
    const oldItems = cartSection.querySelectorAll(".cart-items");
    oldItems.forEach(item => item.remove());
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (count) count.textContent = ` Cart(${totalCount})`;
    if (cart.length === 0) {
        if (cartMessage) cartMessage.style.display = "block";
        return;
    }
    if (cartMessage) cartMessage.style.display = "none";
    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("cart-items", "card");
        const subtotal = (item.price * item.quantity).toFixed(2);
        itemDiv.innerHTML = `
            <div class="cart-img">
                <img src="${item.image}" alt="${item.name}" class="shopping-img">
            </div>
            <div class="data-quantity">
                <h3>${item.name}</h3>
                <div class="quan-control">
                    <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
                    <span class="qty-count">${item.quantity}</span>
                    <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
                </div>
            </div>
            <div class="total-remove">
                <p class="total">Subtotal: $${subtotal}</p>
                <button class="removeBtn" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartSection.appendChild(itemDiv);
    });
}
if (cartSection) {
    cartSection.addEventListener("click", (e) => {
        const target = e.target;
        const id = target.dataset.id;
        if (!id) return; 
        const item = cart.find(i => i.id === id);
        if (target.classList.contains("plus-btn")) {
            item.quantity += 1;
            updateCartUI();
        }
        if (target.classList.contains("minus-btn")) {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                cart = cart.filter(i => i.id !== id);
            }
            updateCartUI();
        }
        if (target.classList.contains("removeBtn")) {
            cart = cart.filter(i => i.id !== id);
            updateCartUI();
        }
    });
}