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
    cart.push({ name: item, price: price });
    renderCart();
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('budget', JSON.stringify(budget));

    document.getElementById('item').value = "";
    document.getElementById('price').value = "";
}

function renderCart() {
    let cartBody = document.getElementById('cart-body');
    cartBody.innerHTML = "";

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <tr>
                <td colspan="3">
                    <div class="empty-state">
                        <strong>Your list is waiting</strong>
                        Add your first item above to get started.
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    cart.forEach(function(entry, index) {
        let row = document.createElement('tr');
        let itemName = document.createElement('td');
        let itemPrice = document.createElement('td');
        let action = document.createElement('td');
        let removeBtn = document.createElement('button');

        itemName.textContent = entry.name;
        itemPrice.textContent = formatNaira(entry.price);
        removeBtn.type = "button";
        removeBtn.className = "item-remove-btn";
        removeBtn.innerHTML = "🗑️";
        removeBtn.setAttribute("aria-label", "Remove " + entry.name);
        removeBtn.title = "Remove item";
        removeBtn.onclick = function() {
            removeItemBtn(index);
        };

        action.appendChild(removeBtn);
        row.appendChild(itemName);
        row.appendChild(itemPrice);
        row.appendChild(action);
        cartBody.appendChild(row);
    });
}

function removeItemBtn(index) {
    let itemToRemove = cart[index];

    if (itemToRemove === undefined) {
        return;
    }

    if (!confirm('Remove ' + itemToRemove.name + ' (' + formatNaira(itemToRemove.price) + ') from your shopping list?')) {
        return;
    }

    let removedItem = cart.splice(index, 1)[0];

    if (removedItem === undefined) {
        return;
    }

    budget += Number(removedItem.price);
    document.getElementById('display').innerHTML =
        `<p>Budget remaining: ${formatNaira(budget)}</p>`;

    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('budget', JSON.stringify(budget));
    renderCart();

    if (typeof updateDashboardSummary === "function") {
        updateDashboardSummary();
    }
}

function resetBudgetBtn() {
    if (!confirm('Are you sure you want to reset your budget and clear all shopping items?')) {
        return;
    }

    budget = 0;
    cart = [];

    localStorage.removeItem('budget');
    localStorage.removeItem('cart');

    document.getElementById('setBudget').value = "";
    document.getElementById('display').innerHTML =
        `<p>Budget remaining: ${formatNaira(budget)}</p>`;

    renderCart();

    if (typeof updateDashboardSummary === "function") {
        updateDashboardSummary();
    }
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
    }
    renderCart();
}
