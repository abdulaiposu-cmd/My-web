function renderProductTable() {
    const body = document.getElementById('productTableBody');
    if (!body) return;

    body.innerHTML = sampleProducts.map(product => `
        <tr>
            <td><img class="product-thumb" src="${product.image || 'assets/img/placeholder.png'}" alt="${product.name}"></td>
            <td>${product.name}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.totalReturn ? formatCurrency(product.totalReturn) : 'N/A'}</td>
            <td>${product.dailyEarning ? formatCurrency(product.dailyEarning) : 'N/A'}</td>
            <td>${product.duration} days</td>
            <td><span class="status-pill ${product.status === 'Active' ? 'active' : product.status === 'Pending' ? 'in-progress' : 'completed'}">${product.status}</span></td>
            <td>${formatCurrency(product.invested)}</td>
            <td>
                <button class="mdc-button mdc-button--outlined product-edit" data-id="${product.id}">Edit</button>
                <button class="mdc-button mdc-button--outlined product-delete" data-id="${product.id}">Remove</button>
            </td>
        </tr>
    `).join('');

    const totalInvested = sampleProducts.reduce((sum, p) => sum + (p.invested || 0), 0);
    const closedCount = sampleProducts.filter(p => p.status === 'Closed').length;

    const totalProductsEl = document.getElementById('totalProducts');
    if (totalProductsEl) totalProductsEl.textContent = sampleProducts.length;
    const liveProductsEl = document.getElementById('liveProducts');
    if (liveProductsEl) liveProductsEl.textContent = sampleProducts.filter(p => p.status === 'Active').length;
    const closedProductsEl = document.getElementById('closedProducts');
    if (closedProductsEl) closedProductsEl.textContent = closedCount;
    const totalInvestedEl = document.getElementById('totalInvested');
    if (totalInvestedEl) totalInvestedEl.textContent = formatCurrency(totalInvested);
}

function renderUserBalanceTable() {
    const body = document.getElementById('userBalanceTableBody');
    if (!body) return;

    body.innerHTML = sampleUsers.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td><strong>${formatCurrency(user.balance || 0)}</strong></td>
            <td>${formatCurrency(user.totalInvested || 0)}</td>
            <td><span class="status-pill ${user.status === 'Active' ? 'active' : user.status === 'Pending' ? 'in-progress' : 'completed'}">${user.status}</span></td>
        </tr>
    `).join('');
}

function renderTransactionsTable() {
    const body = document.getElementById('transactionsTableBody');
    if (!body) return;

    body.innerHTML = sampleTransactions.map(tx => {
        const userName = (sampleUsers.find(u => u.email === tx.userEmail || u.id === tx.userId) || {}).name || 'Unknown';
        const actionButtons = tx.status === 'Pending' && tx.type === 'withdraw' ? `
            <button class="mdc-button mdc-button--outlined tx-approve" data-id="${tx.id}">Approve</button>
            <button class="mdc-button mdc-button--outlined tx-decline" data-id="${tx.id}">Decline</button>
        ` : '';
        return `
        <tr>
            <td>${userName}</td>
            <td>${tx.type}</td>
            <td>${formatCurrency(tx.amount)}</td>
            <td>${new Date(tx.date).toLocaleString()}</td>
            <td>${tx.status}</td>
            <td>${actionButtons}</td>
        </tr>
    `;
    }).join('');
}

function renderInvestmentChart() {
    const canvas = document.getElementById('investmentChart');
    if (!canvas) return;

    const productLabels = sampleProducts.map(p => p.name);
    const investedAmounts = sampleProducts.map(p => p.invested || 0);
    const chartColors = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5'];

    new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: productLabels,
            datasets: [{
                data: investedAmounts,
                backgroundColor: chartColors.slice(0, productLabels.length),
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { font: { size: 13 }, color: '#4b5563' }
                }
            }
        }
    });
}

function renderUserTable() {
    const body = document.getElementById('adminUserTableBody');
    if (!body) return;

    body.innerHTML = sampleUsers.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.password}</td>
            <td>${user.role}</td>
            <td><span class="status-pill ${user.status === 'Active' ? 'active' : user.status === 'Pending' ? 'in-progress' : 'completed'}">${user.status}</span></td>
            <td>
                <button class="mdc-button mdc-button--outlined user-edit" data-id="${user.id}">Edit</button>
                <button class="mdc-button mdc-button--outlined user-block" data-id="${user.id}">${user.status === 'Blocked' ? 'Unblock' : 'Block'}</button>
                <button class="mdc-button mdc-button--outlined user-delete" data-id="${user.id}">Remove</button>
            </td>
        </tr>
    `).join('');

    const totalUsersEl = document.getElementById('totalUsers');
    if (totalUsersEl) totalUsersEl.textContent = sampleUsers.length;
    const blockedUsersEl = document.getElementById('blockedUsers');
    if (blockedUsersEl) blockedUsersEl.textContent = sampleUsers.filter(u => u.status === 'Blocked').length;
}
