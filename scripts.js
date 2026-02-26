const products = [
    { id: 1, name: "Bánh Chưng", price: 150000, img: "" },
    { id: 2, name: "Giò Lụa", price: 180000, img: "" },
    { id: 3, name: "Cành Đào", price: 500000, img: "" },
    { id: 4, name: "Mứt Tết", price: 120000, img: "" },
    { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "" },
    { id: 6, name: "Dưa Hấu", price: 60000, img: "" }
];const productContainer = document.getElementById("product-container");

products.forEach(product => {
    const div = document.createElement("div");

    div.innerHTML = `
        <h3>${product.name}</h3>
        <p>Giá: ${product.price.toLocaleString()} đ</p>
        <button data-id="${product.id}">Mua ngay</button>
        <hr>
    `;

    productContainer.appendChild(div);
});

const cartList = document.getElementById("cart-list");
const totalPriceEl = document.getElementById("total-price");

let total = 0;

productContainer.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        const productId = Number(event.target.dataset.id);

        const selectedProduct = products.find(p => p.id === productId);

        // Xóa dòng "Giỏ hàng đang trống"
        const emptyCart = document.getElementById("empty-cart");
        if (emptyCart) {
            emptyCart.remove();
        }

        // Tạo thẻ li
        const li = document.createElement("li");
        li.innerText = `${selectedProduct.name} - ${selectedProduct.price.toLocaleString()} đ`;

        cartList.appendChild(li);

        // Cập nhật tổng tiền
        total += selectedProduct.price;
        totalPriceEl.innerText = total.toLocaleString();
    }

});

total += selectedProduct.price;
totalPriceEl.innerText = total.toLocaleString();