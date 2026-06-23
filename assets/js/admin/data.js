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
const messages = JSON.parse(localStorage.getItem('messages') || JSON.stringify([]));

function persistData() {
    localStorage.setItem('sampleProducts', JSON.stringify(sampleProducts));
    localStorage.setItem('sampleUsers', JSON.stringify(sampleUsers));
    localStorage.setItem('sampleTransactions', JSON.stringify(sampleTransactions));
    localStorage.setItem('announcements', JSON.stringify(announcements));
    localStorage.setItem('messages', JSON.stringify(messages));
}

function getNextMessageId() {
    return messages.length ? Math.max(...messages.map(m => m.id)) + 1 : 1;
}

function formatCurrency(amount) {
    return `Le ${amount.toLocaleString('en-US')}`;
}

function ensureAdminAccess() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (userData.role !== 'Admin') {
        window.location.href = 'index.html';
    }
}

function getNextProductId() {
    return sampleProducts.length ? Math.max(...sampleProducts.map(p => p.id)) + 1 : 1;
}

function getNextUserId() {
    return sampleUsers.length ? Math.max(...sampleUsers.map(u => u.id)) + 1 : 1;
}
