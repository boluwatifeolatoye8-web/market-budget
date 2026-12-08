let cart = [];
let budget = 0;
const nairaFormatter = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN'
});

function formatNaira(amount) {
    return nairaFormatter.format(amount);
}

window.onload = refresh;

function setBudgetBtn() {
    let input = document.getElementById('setBudget').value.trim();
    let displayBudget = document.getElementById('display');

    if (input === "" || Number(input) <= 0 || isNaN(input)) {
        alert('Kindly enter a valid budget amount');
        return; 
    }
    budget = Number(input);
    displayBudget.innerHTML = `<p>Budget remaining: ${formatNaira(budget)}</p>`;
    localStorage.setItem('budget', JSON.stringify(budget));
}

function addItemBtn() {
    let item = document.getElementById('item').value.trim();
    let priceInput = document.getElementById('price').value.trim();
    let price = Number(priceInput);
    let cartBody = document.getElementById('cart-body');
    let displayBudget = document.getElementById('display');

    if (item === "" || priceInput === "" || isNaN(price) || price <= 0) {
        alert('Please enter a valid item and price');
        return;
    }
    if (budget <= 0 || budget - price < 0) {
        alert('Insufficient funds');
        return;
    }
    budget -= price;
    displayBudget.innerHTML = `<p>Budget remaining: ${formatNaira(budget)}</p>`;
    cartBody.innerHTML += `
        <tr>
            <td>${item}</td>
            <td>${formatNaira(price)}</td>
        </tr>
    `;
    cart.push({ name: item, price: price });
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('budget', JSON.stringify(budget));

    document.getElementById('item').value = "";
    document.getElementById('price').value = "";
}

function refresh() {
    let savedBudget = JSON.parse(localStorage.getItem('budget'));
    let savedCart = JSON.parse(localStorage.getItem('cart'));
    let displayBudget = document.getElementById('display');
    let cartBody = document.getElementById('cart-body');

    if (savedBudget !== null) {
        budget = Number(savedBudget);
        displayBudget.innerHTML = `<p>Budget remaining: ${formatNaira(budget)}</p>`;
    }
    if (savedCart !== null) {
        cart = savedCart;
        cartBody.innerHTML = ""; 
        cart.forEach(entry => {
            cartBody.innerHTML += `
                <tr>
                    <td>${entry.name}</td>
                    <td>${formatNaira(entry.price)}</td>
                </tr>
            `;
        });
    }
}
