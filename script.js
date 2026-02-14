let products = JSON.parse(localStorage.getItem("products")) || [];
let totalRevenue = parseFloat(localStorage.getItem("revenue")) || 0;
let totalProfit = parseFloat(localStorage.getItem("profit")) || 0;

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("revenue", totalRevenue);
    localStorage.setItem("profit", totalProfit);
}

function displayInventory() {
    const inventory = document.getElementById("inventory");
    inventory.innerHTML = "";

    products.forEach(product => {
        inventory.innerHTML += `
            <div class="product">
                <strong>${product.name}</strong><br>
                Cost/L: $${product.cost} | Price/L: $${product.price}<br>
                Stock: ${product.stock.toFixed(2)} Litres
                <input type="number" placeholder="Add Stock (Litres)"
                    onchange="addStock('${product.name}', this.value)">
            </div>
        `;
    });

    document.getElementById("revenue").innerText = totalRevenue.toFixed(2);
    document.getElementById("profit").innerText = totalProfit.toFixed(2);
}

function addProduct() {
    const name = document.getElementById("name").value.trim();
    const cost = parseFloat(document.getElementById("cost").value);
    const price = parseFloat(document.getElementById("price").value);
    const stock = parseFloat(document.getElementById("stock").value);

    if (!name || isNaN(cost) || isNaN(price) || isNaN(stock)) {
        alert("Please fill all fields correctly.");
        return;
    }

    const existing = products.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existing) {
        alert("Paint already exists!");
        return;
    }

    products.push({ name, cost, price, stock });
    saveData();
    displayInventory();

    document.getElementById("name").value = "";
    document.getElementById("cost").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
}

function addStock(name, qty) {
    qty = parseFloat(qty);
    if (isNaN(qty) || qty <= 0) return;

    const product = products.find(p => p.name === name);
    if (product) {
        product.stock += qty;
        saveData();
        displayInventory();
    }
}

function sellProduct() {
    const name = document.getElementById("sellName").value.trim();
    const size = parseFloat(document.getElementById("sizeSelect").value);

    const product = products.find(p => p.name.toLowerCase() === name.toLowerCase());

    if (!product) {
        alert("Paint not found.");
        return;
    }

    if (product.stock < size) {
        alert("Not enough stock.");
        return;
    }

    product.stock -= size;

    const sale


    const firebaseConfig = {
      apiKey: "AIzaSyA6hpUtkmlDQ0dn7VNWTQ8g7zixxi4wO8Q",
      authDomain: "paint-pos-system.firebaseapp.com",
      projectId: "paint-pos-system",
      storageBucket: "paint-pos-system.firebasestorage.app",
      messagingSenderId: "516744691025",
      appId: "1:516744691025:web:d6732b3ca6ad75891ba770",
      measurementId: "G-Q0FEDJL6GV"
    };