// 示例卡牌数据
const cardData = [
    {
        id: 1,
        title: 'Dragon Knight',
        category: 'warrior',
        rarity: 'legendary',
        image: '../assets/images/cards/1.png',
        description: 'A mighty warrior wielding the power of ancient dragons. His sword cuts through dimensions.',
        class: 'Warrior',
        lore: 'Born from the ashes of the Eternal Flame, the Dragon Knight serves as the guardian of the realm.'
    },
    {
        id: 2,
        title: 'Arcane Mage',
        category: 'mage',
        rarity: 'epic',
        image: '../assets/images/cards/2.png',
        description: 'Master of the arcane arts, capable of bending reality with a single spell.',
        class: 'Mage',
        lore: 'Trained in the forbidden towers of Eldoria, she commands the very fabric of magic itself.'
    },
    {
        id: 3,
        title: 'Shadow Assassin',
        category: 'assassin',
        rarity: 'rare',
        image: '../assets/images/cards/3.png',
        description: 'A silent killer who strikes from the shadows, unseen and unheard.',
        class: 'Assassin',
        lore: 'Forged in the darkness of the underworld, he moves like a whisper in the night.'
    },
    {
        id: 4,
        title: 'Necromancer Lord',
        category: 'summoner',
        rarity: 'legendary',
        image: '../assets/images/cards/4.png',
        description: 'Commands legions of undead minions to do his bidding.',
        class: 'Summoner',
        lore: 'The master of death itself, he has conquered the veil between life and eternity.'
    },
    {
        id: 5,
        title: 'Frost Dragon',
        category: 'dragon',
        rarity: 'epic',
        image: '../assets/images/cards/5.png',
        description: 'An ancient ice dragon whose breath can freeze time itself.',
        class: 'Dragon',
        lore: 'Guardian of the frozen peaks, her wings span the distance between stars.'
    },
    {
        id: 6,
        title: 'Undead Warrior',
        category: 'undead',
        rarity: 'common',
        image: '../assets/images/cards/6.png',
        description: 'A skeletal warrior risen from the grave, relentless in battle.',
        class: 'Undead',
        lore: 'What was once a noble knight now serves in undeath, bound by dark magic.'
    }
];

let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    initCards();
    initFilters();
    initModals();
    initNewsletter();
    initLogin();
    initAppNav();
});

function initCards() {
    const cardsContainer = document.getElementById('cardsContainer');
    cardsContainer.innerHTML = '';

    const filteredCards = currentFilter === 'all'
        ? cardData
        : cardData.filter(card => card.category === currentFilter);

    filteredCards.forEach(card => {
        const cardElement = createCardElement(card);
        cardsContainer.appendChild(cardElement);
    });
}

function createCardElement(card) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-item';
    cardDiv.setAttribute('data-category', card.category);

    cardDiv.innerHTML = `
        <img src="${card.image}" alt="${card.title}" class="card-image" onerror="this.src='https://via.placeholder.com/250x300?text=${card.title}'">
        <div class="card-info">
            <h3 class="card-title">${card.title}</h3>
            <span class="card-rarity ${card.rarity}">${card.rarity.charAt(0).toUpperCase() + card.rarity.slice(1)}</span>
            <span class="card-class">${card.class}</span>
        </div>
    `;

    cardDiv.addEventListener('click', () => {
        showCardDetail(card);
    });

    return cardDiv;
}

function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.getAttribute('data-filter');
            initCards();
        });
    });
}

function showCardDetail(card) {
    const modal = document.getElementById('cardModal');
    const modalImage = document.getElementById('cardDetailImage');
    const modalTitle = document.getElementById('cardDetailTitle');
    const modalDesc = document.getElementById('cardDetailDesc');
    const modalRarity = document.getElementById('cardRarity');
    const modalClass = document.getElementById('cardClass');

    modalImage.src = card.image;
    modalImage.alt = card.title;
    modalTitle.textContent = card.title;
    modalDesc.textContent = card.description;
    modalRarity.textContent = card.rarity.charAt(0).toUpperCase() + card.rarity.slice(1);
    modalRarity.className = `card-rarity ${card.rarity}`;
    modalClass.textContent = card.class;

    modal.classList.add('show');
}

function initModals() {
    const cardModal = document.getElementById('cardModal');
    const cardModalBackdrop = document.getElementById('cardModalBackdrop');
    const cardModalClose = document.getElementById('cardModalClose');

    const closeCardModal = () => {
        cardModal.classList.remove('show');
    };

    cardModalBackdrop.addEventListener('click', closeCardModal);
    cardModalClose.addEventListener('click', closeCardModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cardModal.classList.contains('show')) {
            closeCardModal();
        }
    });

    const subscribeModal = document.getElementById('subscribeModal');
    const subscribeModalBackdrop = document.getElementById('subscribeModalBackdrop');
    const subscribeModalClose = document.getElementById('subscribeModalClose');

    const closeSubscribeModal = () => {
        subscribeModal.classList.remove('show');
    };

    subscribeModalBackdrop.addEventListener('click', closeSubscribeModal);
    subscribeModalClose.addEventListener('click', closeSubscribeModal);
}

function initNewsletter() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    const emailInput = document.getElementById('emailInput');

    subscribeBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();

        if (email && email.includes('@')) {
            const subscribeModal = document.getElementById('subscribeModal');
            subscribeModal.classList.add('show');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

function initLogin() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginModal = document.getElementById('loginModal');
    const loginForm = document.getElementById('loginForm');
    const loginModalBackdrop = document.getElementById('loginModalBackdrop');
    const loginModalClose = document.getElementById('loginModalClose');
    const userInfo = document.getElementById('userInfo');
    const usernameSpan = document.getElementById('username');

    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('show');
    });

    const closeLoginModal = () => {
        loginModal.classList.remove('show');
    };

    loginModalBackdrop.addEventListener('click', closeLoginModal);
    loginModalClose.addEventListener('click', closeLoginModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('show')) {
            closeLoginModal();
        }
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('userInput').value;
        const password = document.getElementById('password').value;

        if (username === 'player' && password === '123456') {
            usernameSpan.textContent = username;
            loginBtn.style.display = 'none';
            userInfo.style.display = 'flex';
            closeLoginModal();
            alert('Login successful!');
        } else {
            alert('Invalid username or password!');
        }
    });

    logoutBtn.addEventListener('click', () => {
        loginBtn.style.display = 'inline-block';
        userInfo.style.display = 'none';
        loginForm.reset();
        alert('Logged out successfully!');
    });

    document.getElementById('joinMembership').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Join Membership feature coming soon!');
    });

    document.getElementById('forgotPassword').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Forgot Password feature coming soon!');
    });

    document.getElementById('forgotAccount').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Forgot Account feature coming soon!');
    });
}

function initAppNav() {
    const navButtons = document.querySelectorAll('.app-nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const targetId = button.getAttribute('data-target');
            if (!targetId) return;

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}
