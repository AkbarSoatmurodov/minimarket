const addButtons = document.querySelectorAll(".header_card .btn");
const cartContainer = document.getElementById("cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

addButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const card = btn.parentElement;
        const title = card.querySelector(".matn").innerText;
        const priceText = card.querySelector(".narx").innerText.replace(/\D/g, '');
        const price = parseFloat(priceText);
        const image = card.querySelector("img").src;

        const product = { id: index, title, price, image, qty: 1 };
        const exist = cart.find(item => item.id === index);
        if (exist) {
            exist.qty += 1;
        } else {
            cart.push(product);
        }

        saveCart();
        renderCart();
    });
});

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Savat bo‘sh</p>";
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("header_card"); 

        div.innerHTML = `
            <img class="images" src="${item.image}" style="width:100px;height:100px;" />
            <h3 class="narx">${item.price} x ${item.qty}</h3>
            <p class="matn">${item.title}</p>
            <button class="btn">O‘chirish</button>
        `;

        div.querySelector(".btn").addEventListener("click", () => removeFromCart(item.id));
        cartContainer.appendChild(div);
    });

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const summary = document.createElement("p");
    summary.innerHTML = `<strong>Mahsulotlar soni:</strong> ${totalQty} | <strong>Umumiy summa:</strong> $${totalPrice.toFixed(2)}`;
    cartContainer.appendChild(summary);
}

renderCart();
