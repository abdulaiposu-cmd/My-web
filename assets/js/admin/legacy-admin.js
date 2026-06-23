const sampleProducts = JSON.parse(localStorage.getItem('sampleProducts') || JSON.stringify([
    { id: 1, name: 'Coffee Bean Plan', price: 150000, duration: 30, totalReturn: 180000, dailyEarning: 6000, status: 'Active', invested: 780000, details: 'Premium coffee investment for 30 days.', image: '' },
    { id: 2, name: 'Rice Harvest Fund', price: 200000, duration: 45, totalReturn: 240000, dailyEarning: 5333, status: 'Active', invested: 920000, details: 'Rice cultivation funding with guaranteed returns.', image: '' },
    { id: 3, name: 'Cassava Root Boost', price: 120000, duration: 25, totalReturn: 138000, dailyEarning: 5520, status: 'Pending', invested: 310000, details: 'Cassava processing package with short-term yield.', image: '' }
]));

const sampleUsers = JSON.parse(localStorage.getItem('sampleUsers') || JSON.stringify([
    { id: 1, name: 'Amina Conteh', email: 'amina@example.com', phone: '+232 77 123456', password: 'Pass@123', role: 'Admin', status: 'Active', balance: 1250000, totalInvested: 1420000 },
    { id: 2, name: 'Samuel Koroma', email: 'samuel@example.com', phone: '+232 76 987654', password: 'Samu2024!', role: 'Manager', status: 'Pending', balance: 820000, totalInvested: 980000 },
    { id: 3, name: 'Fatmata Bangura', email: 'fatmata@example.com', phone: '+232 78 112233', password: 'F@tmata99', role: 'Support', status: 'Active', balance: 430000, totalInvested: 520000 },
    { id: 4, name: 'Mohamed Turay', email: 'mohamed@example.com', phone: '+232 75 445566', password: 'M0hamed!', role: 'User', status: 'Blocked', balance: 60000, totalInvested: 250000 }
]));

const sampleTransactions = JSON.parse(localStorage.getItem('sampleTransactions') || JSON.stringify([
    { id: 1, userId: 1, type: 'deposit', amount: 500000, date: '2026-06-01', status: 'Completed' },
    { id: 2, userId: 2, type: 'withdraw', amount: 200000, date: '2026-06-05', status: 'Pending' },
    { id: 3, userId: 3, type: 'deposit', amount: 300000, date: '2026-06-10', status: 'Completed' }
]));

const announcements = JSON.parse(localStorage.getItem('announcements') || JSON.stringify([]));

// Persist helper
function persistData() {
    localStorage.setItem('sampleProducts', JSON.stringify(sampleProducts));
    localStorage.setItem('sampleUsers', JSON.stringify(sampleUsers));
    localStorage.setItem('sampleTransactions', JSON.stringify(sampleTransactions));
    localStorage.setItem('announcements', JSON.stringify(announcements));
}

// legacy bundle kept for reference; new modular admin scripts in assets/js/admin/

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

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('active');
}

function resetProductForm() {
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productTotalReturn').value = '';
    document.getElementById('productDailyEarning').value = '';
    document.getElementById('productDuration').value = '';
    document.getElementById('productStatus').value = 'Active';
    document.getElementById('productDetails').value = '';
    const imgInput = document.getElementById('productImage');
    if (imgInput) { imgInput.value = ''; imgInput.removeAttribute('data-current'); }
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) urlInput.value = '';
    document.getElementById('productModalTitle').textContent = 'Add Product';
}

function resetUserForm() {
    document.getElementById('userId').value = '';
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userPhone').value = '';
    document.getElementById('userPassword').value = '';
    document.getElementById('userRole').value = 'User';
    document.getElementById('userStatus').value = 'Active';
    document.getElementById('userModalTitle').textContent = 'Add User';
}

function populateProductForm(product) {
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productTotalReturn').value = product.totalReturn || '';
    document.getElementById('productDailyEarning').value = product.dailyEarning || '';
    document.getElementById('productDuration').value = product.duration;
    document.getElementById('productStatus').value = product.status;
    document.getElementById('productDetails').value = product.details || '';
    const imgInput = document.getElementById('productImage');
    if (imgInput) { imgInput.value = ''; imgInput.setAttribute('data-current', product.image || ''); }
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) urlInput.value = (product.image && product.image.startsWith('http')) ? product.image : '';
    document.getElementById('productModalTitle').textContent = 'Edit Product';
}

function populateUserForm(user) {
    document.getElementById('userId').value = user.id;
    document.getElementById('userName').value = user.name;
    document.getElementById('userEmail').value = user.email;
    document.getElementById('userPhone').value = user.phone;
    document.getElementById('userPassword').value = user.password;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userStatus').value = user.status;
    document.getElementById('userModalTitle').textContent = 'Edit User';
}

function filterTable(inputId, rowsSelector) {
    const input = document.getElementById(inputId);
    const rows = Array.from(document.querySelectorAll(rowsSelector));
    if (!input) return;

    input.addEventListener('input', function() {
        const query = input.value.trim().toLowerCase();
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    });
}

function deleteProductById(id) {
    const index = sampleProducts.findIndex(item => item.id === id);
    if (index !== -1) {
        sampleProducts.splice(index, 1);
        persistData();
        renderProductTable();
    }
}

function deleteUserById(id) {
    const index = sampleUsers.findIndex(item => item.id === id);
    if (index !== -1) {
        sampleUsers.splice(index, 1);
        persistData();
        renderUserTable();
    }
}

function toggleUserBlock(id) {
    const user = sampleUsers.find(item => item.id === id);
    if (!user) return;
    user.status = user.status === 'Blocked' ? 'Active' : 'Blocked';
    persistData();
    renderUserTable();
}

function getNextProductId() {
    return sampleProducts.length ? Math.max(...sampleProducts.map(p => p.id)) + 1 : 1;
}

function getNextUserId() {
    return sampleUsers.length ? Math.max(...sampleUsers.map(u => u.id)) + 1 : 1;
}

function approveTransaction(id) {
    const txIndex = sampleTransactions.findIndex(t => t.id === id);
    if (txIndex === -1) return;
    const tx = sampleTransactions[txIndex];
    if (tx.status !== 'Pending') return;

    // find user by email
    const user = sampleUsers.find(u => u.email === tx.userEmail || u.id === tx.userId);
    if (user) {
        // Deduct amount + fee from user's balance if still available
        const total = (tx.amount || 0) + (tx.fee || 0);
        if ((user.balance || 0) >= total) {
            user.balance = (user.balance || 0) - total;
        } else {
            // insufficient funds: mark declined
            sampleTransactions[txIndex].status = 'Declined';
            persistData();
            alert('Cannot approve: user has insufficient balance. Transaction declined.');
            renderTransactionsTable();
            renderUserBalanceTable();
            return;
        }
    }

    sampleTransactions[txIndex].status = 'Completed';
    persistData();
    renderTransactionsTable();
    renderUserBalanceTable();
}

function declineTransaction(id) {
    const txIndex = sampleTransactions.findIndex(t => t.id === id);
    if (txIndex === -1) return;
    sampleTransactions[txIndex].status = 'Declined';
    persistData();
    renderTransactionsTable();
}

function handleProductFormSubmit(event) {
    event.preventDefault();
    const id = parseInt(document.getElementById('productId').value, 10);
    const name = document.getElementById('productName').value.trim();
    const price = parseInt(document.getElementById('productPrice').value, 10);
    const totalReturn = parseInt(document.getElementById('productTotalReturn').value, 10);
    const dailyEarning = parseInt(document.getElementById('productDailyEarning').value, 10);
    const duration = parseInt(document.getElementById('productDuration').value, 10);
    const status = document.getElementById('productStatus').value;
    const imageInput = document.getElementById('productImage');
    const details = document.getElementById('productDetails').value.trim();

    // image handling: if a file is selected, read as data URL
    const file = imageInput.files && imageInput.files[0];

    if (!name || !price || !duration || !totalReturn || !dailyEarning) {
        alert('Please fill in all required product fields.');
        return;
    }

    function saveProduct(imageData) {
        if (id) {
            const product = sampleProducts.find(item => item.id === id);
            if (product) {
                product.name = name;
                product.price = price;
                product.totalReturn = totalReturn;
                product.dailyEarning = dailyEarning;
                product.duration = duration;
                product.status = status;
                if (imageData) product.image = imageData;
                product.details = details;
            }
        } else {
            sampleProducts.push({
                id: getNextProductId(),
                name,
                price,
                totalReturn,
                dailyEarning,
                duration,
                status,
                invested: 0,
                image: imageData || '',
                details
            });
        }

        persistData();
        renderProductTable();
        renderInvestmentChart();
        closeModal('productModal');
        resetProductForm();
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            saveProduct(e.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        // no new file selected: prefer provided URL, otherwise use current stored image for edits
        const urlInput = document.getElementById('productImageUrl');
        const curImage = (urlInput && urlInput.value) ? urlInput.value.trim() : (imageInput.getAttribute('data-current') || '');
        saveProduct(curImage);
    }
}

function handleUserFormSubmit(event) {
    event.preventDefault();
    const id = parseInt(document.getElementById('userId').value, 10);
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const password = document.getElementById('userPassword').value.trim();
    const role = document.getElementById('userRole').value;
    const status = document.getElementById('userStatus').value;

    if (!name || !email || !phone || !password) {
        alert('Please fill in all required user fields.');
        return;
    }

    if (id) {
        const user = sampleUsers.find(item => item.id === id);
        if (user) {
            user.name = name;
            user.email = email;
            user.phone = phone;
            user.password = password;
            user.role = role;
            user.status = status;
        }
    } else {
        sampleUsers.push({ id: getNextUserId(), name, email, phone, password, role, status, balance: 0, totalInvested: 0 });
    }

    persistData();
    renderUserTable();
    closeModal('userModal');
    resetUserForm();
}

function handleActionClick(event) {
    const button = event.target.closest('button');
    if (!button) return;

    if (button.matches('.product-edit')) {
        const id = parseInt(button.dataset.id, 10);
        const product = sampleProducts.find(item => item.id === id);
        if (product) {
            populateProductForm(product);
            openModal('productModal');
        }
    }

    if (button.matches('.product-delete')) {
        const id = parseInt(button.dataset.id, 10);
        if (confirm('Remove this product?')) {
            deleteProductById(id);
        }
    }

    if (button.matches('.user-edit')) {
        const id = parseInt(button.dataset.id, 10);
        const user = sampleUsers.find(item => item.id === id);
        if (user) {
            populateUserForm(user);
            openModal('userModal');
        }
    }

    if (button.matches('.user-block')) {
        const id = parseInt(button.dataset.id, 10);
        toggleUserBlock(id);
    }

    if (button.matches('.user-delete')) {
        const id = parseInt(button.dataset.id, 10);
        if (confirm('Remove this user?')) {
            deleteUserById(id);
        }
    }

    if (button.matches('.tx-approve')) {
        const id = parseInt(button.dataset.id, 10);
        approveTransaction(id);
    }

    if (button.matches('.tx-decline')) {
        const id = parseInt(button.dataset.id, 10);
        declineTransaction(id);
    }

    if (button.matches('[data-close]')) {
        closeModal(button.dataset.close);
    }
}

function initAdminPage() {
    ensureAdminAccess();
    
    const addProductBtn = document.getElementById('addProductBtn');
    const addUserBtn = document.getElementById('addUserBtn');
    const productForm = document.getElementById('productForm');
    const userForm = document.getElementById('userForm');
    const logoutBtn = document.getElementById('adminLogoutBtn');
    const productSearch = document.getElementById('productSearch');
    const userSearch = document.getElementById('userSearch');
    const publishAnnouncementBtn = document.getElementById('publishAnnouncementBtn');

    renderProductTable();
    renderUserTable();
    renderUserBalanceTable();
    renderInvestmentChart();
    renderTransactionsTable();

    if (productSearch) productSearch.addEventListener('input', () => {
        const query = productSearch.value.trim().toLowerCase();
        document.querySelectorAll('#productTableBody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });

    if (userSearch) userSearch.addEventListener('input', () => {
        const query = userSearch.value.trim().toLowerCase();
        document.querySelectorAll('#adminUserTableBody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });

    if (addProductBtn) addProductBtn.addEventListener('click', () => {
        resetProductForm();
        openModal('productModal');
    });

    if (addUserBtn) addUserBtn.addEventListener('click', () => {
        resetUserForm();
        openModal('userModal');
    });

    if (productForm) productForm.addEventListener('submit', handleProductFormSubmit);
    if (userForm) userForm.addEventListener('submit', handleUserFormSubmit);
    document.addEventListener('click', handleActionClick);

    if (logoutBtn) logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('userData');
        window.location.href = 'index.html';
    });

    if (publishAnnouncementBtn) {
        publishAnnouncementBtn.addEventListener('click', () => {
            const title = document.getElementById('announcementTitle').value.trim();
            const message = document.getElementById('announcementMessage').value.trim();
            const imageUrl = document.getElementById('announcementImageUrl').value.trim();
            const imageFileInput = document.getElementById('announcementImageFile');
            if (!title || !message) { alert('Please provide title and message for announcement.'); return; }

            function saveAnnouncement(imageData) {
                const ann = { id: announcements.length ? Math.max(...announcements.map(a => a.id)) + 1 : 1, title, message, image: imageData || '', date: new Date().toISOString() };
                announcements.unshift(ann);
                persistData();
                alert('Announcement published.');
                document.getElementById('announcementTitle').value = '';
                document.getElementById('announcementMessage').value = '';
                const urlInput = document.getElementById('announcementImageUrl'); if (urlInput) urlInput.value = '';
                if (imageFileInput) imageFileInput.value = '';
            }

            if (imageFileInput && imageFileInput.files && imageFileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) { saveAnnouncement(e.target.result); };
                reader.readAsDataURL(imageFileInput.files[0]);
            } else if (imageUrl) {
                saveAnnouncement(imageUrl);
            } else {
                saveAnnouncement('');
            }
        });
    }

    // Profile edit handlers
    const editProfileBtn = document.getElementById('editProfileBtn');
    const profileForm = document.getElementById('profileForm');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => {
            const userData = JSON.parse(localStorage.getItem('userData') || '{}');
            document.getElementById('profileName').value = userData.fullName || '';
            document.getElementById('profileEmail').value = userData.email || '';
            document.getElementById('profilePassword').value = '';
            document.getElementById('profileImageUrl').value = userData.avatar || '';
            openModal('profileModal');
        });
    }
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('profileName').value.trim();
            const email = document.getElementById('profileEmail').value.trim();
            const password = document.getElementById('profilePassword').value;
            const imageUrl = document.getElementById('profileImageUrl').value.trim();
            const imageFileInput = document.getElementById('profileImageFile');

            function saveProfile(imageData) {
                const userData = JSON.parse(localStorage.getItem('userData') || '{}');
                // update local userData
                userData.fullName = name || userData.fullName;
                userData.email = email || userData.email;
                if (imageData) userData.avatar = imageData;
                localStorage.setItem('userData', JSON.stringify(userData));

                // update sampleUsers record if exists
                const userRecord = sampleUsers.find(u => u.email === userData.email || u.email === email);
                if (userRecord) {
                    userRecord.name = userData.fullName;
                    userRecord.email = userData.email;
                    if (password) userRecord.password = password;
                    if (imageData) userRecord.avatar = imageData;
                }
                persistData();
                alert('Profile updated.');
                closeModal('profileModal');
            }

            if (imageFileInput && imageFileInput.files && imageFileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(ev) { saveProfile(ev.target.result); };
                reader.readAsDataURL(imageFileInput.files[0]);
            } else if (imageUrl) {
                saveProfile(imageUrl);
            } else {
                saveProfile();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', initAdminPage);
