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

    const currentUser = JSON.parse(localStorage.getItem('userData') || '{}');
    if (currentUser.email && currentUser.email.toLowerCase() === user.email.toLowerCase() && user.status === 'Blocked') {
        alert('You have been blocked by the admin. Your session will now end.');
        localStorage.removeItem('userData');
        window.location.href = 'index.html';
    }
}

function approveTransaction(id) {
    const txIndex = sampleTransactions.findIndex(t => t.id === id);
    if (txIndex === -1) return;
    const tx = sampleTransactions[txIndex];
    if (tx.status !== 'Pending') return;

    const user = sampleUsers.find(u => u.email === tx.userEmail || u.id === tx.userId);
    if (user) {
        const total = (tx.amount || 0) + (tx.fee || 0);
        if ((user.balance || 0) >= total) {
            user.balance = (user.balance || 0) - total;
        } else {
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

    const sendPrivateMessageBtn = document.getElementById('sendPrivateMessageBtn');
    if (sendPrivateMessageBtn) {
        sendPrivateMessageBtn.addEventListener('click', () => {
            const recipient = document.getElementById('privateMessageRecipient').value;
            const title = document.getElementById('privateMessageTitle').value.trim();
            const message = document.getElementById('privateMessageBody').value.trim();
            if (!recipient || !title || !message) { alert('Please select a recipient and fill in title and message.'); return; }

            const msg = {
                id: getNextMessageId(),
                type: 'admin',
                title,
                message,
                recipientEmail: recipient,
                date: new Date().toISOString(),
                status: 'Unread'
            };
            messages.unshift(msg);
            persistData();
            alert('Private message sent.');
            document.getElementById('privateMessageTitle').value = '';
            document.getElementById('privateMessageBody').value = '';
            document.getElementById('privateMessageRecipient').value = 'all';
        });
    }

    function populatePrivateMessageRecipients() {
        const select = document.getElementById('privateMessageRecipient');
        if (!select) return;
        select.innerHTML = '<option value="all">All Users</option>' + sampleUsers.map(user => `
            <option value="${user.email}">${user.name} (${user.email})</option>
        `).join('');
    }

    populatePrivateMessageRecipients();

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
                userData.fullName = name || userData.fullName;
                userData.email = email || userData.email;
                if (imageData) userData.avatar = imageData;
                localStorage.setItem('userData', JSON.stringify(userData));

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
