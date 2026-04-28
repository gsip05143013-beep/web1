// 示例卡牌数据
const cardData = [
    {
        id: 1,
        title: 'Dragon Knight',
        category: 'warrior',
        rarity: 'legendary',
        image: './assets/images/cards/1.png',
        description: 'A mighty warrior wielding the power of ancient dragons. His sword cuts through dimensions.',
        class: 'Warrior',
        lore: 'Born from the ashes of the Eternal Flame, the Dragon Knight serves as the guardian of the realm.'
    },
    {
        id: 2,
        title: 'Arcane Mage',
        category: 'mage',
        rarity: 'epic',
        image: './assets/images/cards/2.png',
        description: 'Master of the arcane arts, capable of bending reality with a single spell.',
        class: 'Mage',
        lore: 'Trained in the forbidden towers of Eldoria, she commands the very fabric of magic itself.'
    },
    {
        id: 3,
        title: 'Shadow Assassin',
        category: 'assassin',
        rarity: 'rare',
        image: './assets/images/cards/3.png',
        description: 'A silent killer who strikes from the shadows, unseen and unheard.',
        class: 'Assassin',
        lore: 'Forged in the darkness of the underworld, he moves like a whisper in the night.'
    },
    {
        id: 4,
        title: 'Necromancer Lord',
        category: 'summoner',
        rarity: 'legendary',
        image: './assets/images/cards/4.png',
        description: 'Commands legions of undead minions to do his bidding.',
        class: 'Summoner',
        lore: 'The master of death itself, he has conquered the veil between life and eternity.'
    },
    {
        id: 5,
        title: 'Frost Dragon',
        category: 'dragon',
        rarity: 'epic',
        image: './assets/images/cards/5.png',
        description: 'An ancient ice dragon whose breath can freeze time itself.',
        class: 'Dragon',
        lore: 'Guardian of the frozen peaks, her wings span the distance between stars.'
    },
    {
        id: 6,
        title: 'Undead Warrior',
        category: 'undead',
        rarity: 'common',
        image: './assets/images/cards/6.png',
        description: 'A skeletal warrior risen from the grave, relentless in battle.',
        class: 'Undead',
        lore: 'What was once a noble knight now serves in undeath, bound by dark magic.'
    }
];

// 当前筛选类别
let currentFilter = 'all';

const newsData = [
    {
        id: 'news1',
        title: 'New Card Pack Released',
        date: '2024-01-15',
        tag: 'Update',
        text: 'The latest CARDLORE expansion is live with new legendary units, updated deck crafting, and powerful synergies designed for fast-paced gameplay.'
    },
    {
        id: 'news2',
        title: 'Tournament Season Begins',
        date: '2024-01-10',
        tag: 'Event',
        text: 'Ranked season starts now. Compete in seasonal events, earn exclusive rewards, and climb the leaderboard with your favorite cards.'
    }
];

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    initCards();
    initFilters();
    initModals();
    initNewsletter();
    initLogin();
    initNews();
    initScrollEffects();
});

/**
 * 初始化卡牌展示
 */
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

/**
 * 创建卡牌元素
 */
function createCardElement(card) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-item';
    cardDiv.setAttribute('data-category', card.category);

    cardDiv.innerHTML = `
        <img src="${card.image}" alt="${card.title}" class="card-image" onerror="this.src='https://via.placeholder.com/250x300?text=${card.title}'">
        <div class="card-info">
            <h3 class="card-title">${card.title}</h3>
            <span class="card-rarity ${card.rarity}">${card.rarity.charAt(0).toUpperCase() + card.rarity.slice(1)}</span>
            <p class="card-class">${card.class}</p>
        </div>
    `;

    // 添加点击事件
    cardDiv.addEventListener('click', () => {
        showCardDetail(card);
    });

    return cardDiv;
}

/**
 * 初始化筛选按钮
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有active类
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // 添加active类到当前按钮
            button.classList.add('active');

            // 更新当前筛选
            currentFilter = button.getAttribute('data-filter');

            // 重新初始化卡牌
            initCards();
        });
    });
}

function initNews() {
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const newsId = card.getAttribute('data-news');
            const item = newsData.find(news => news.id === newsId);
            if (item) {
                showNewsModal(item);
            }
        });
    });
}

function showNewsModal(item) {
    const newsModal = document.getElementById('newsModal');
    document.getElementById('newsModalTitle').textContent = item.title;
    document.getElementById('newsModalDate').textContent = `${item.date} • ${item.tag}`;
    document.getElementById('newsModalText').textContent = item.text;
    newsModal.classList.add('show');
}

/**
 * 显示卡牌详情
 */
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

/**
 * 初始化模态框
 */
function initModals() {
    // 卡牌详情模态框
    const cardModal = document.getElementById('cardModal');
    const cardModalBackdrop = document.getElementById('cardModalBackdrop');
    const cardModalClose = document.getElementById('cardModalClose');

    const closeCardModal = () => {
        cardModal.classList.remove('show');
    };

    cardModalBackdrop.addEventListener('click', closeCardModal);
    cardModalClose.addEventListener('click', closeCardModal);

    // 新闻详情模态框
    const newsModal = document.getElementById('newsModal');
    const newsModalBackdrop = document.getElementById('newsModalBackdrop');
    const newsModalClose = document.getElementById('newsModalClose');

    const closeNewsModal = () => {
        newsModal.classList.remove('show');
    };

    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (cardModal.classList.contains('show')) {
                closeCardModal();
            }
            if (newsModal.classList.contains('show')) {
                closeNewsModal();
            }
        }
    });

    // 预约成功模态框
    const subscribeModal = document.getElementById('subscribeModal');
    const subscribeModalBackdrop = document.getElementById('subscribeModalBackdrop');
    const subscribeModalClose = document.getElementById('subscribeModalClose');

    const closeSubscribeModal = () => {
        subscribeModal.classList.remove('show');
    };

    subscribeModalBackdrop.addEventListener('click', closeSubscribeModal);
    subscribeModalClose.addEventListener('click', closeSubscribeModal);

    newsModalBackdrop.addEventListener('click', closeNewsModal);
    newsModalClose.addEventListener('click', closeNewsModal);
}

/**
 * 初始化邮件订阅
 */
function initNewsletter() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    const emailInput = document.getElementById('emailInput');

    subscribeBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();

        if (email && email.includes('@')) {
            // 显示成功模态框
            const subscribeModal = document.getElementById('subscribeModal');
            subscribeModal.classList.add('show');

            // 清空输入框
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

/**
 * 初始化登录功能
 */
function initLogin() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginModal = document.getElementById('loginModal');
    const loginForm = document.getElementById('loginForm');
    const loginModalBackdrop = document.getElementById('loginModalBackdrop');
    const loginModalClose = document.getElementById('loginModalClose');
    const userInfo = document.getElementById('userInfo');
    const usernameSpan = document.getElementById('username');

    // 显示登录模态框
    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('show');
    });

    // 关闭登录模态框
    const closeLoginModal = () => {
        loginModal.classList.remove('show');
    };

    loginModalBackdrop.addEventListener('click', closeLoginModal);
    loginModalClose.addEventListener('click', closeLoginModal);

    // ESC键关闭登录模态框
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('show')) {
            closeLoginModal();
        }
    });

    // 登录表单提交
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('userInput').value;
        const password = document.getElementById('password').value;

        // 验证账号密码
        if (username === 'player' && password === '123456') {
            // 登录成功
            usernameSpan.textContent = username;
            loginBtn.style.display = 'none';
            userInfo.style.display = 'flex';
            closeLoginModal();
            alert('Login successful!');
        } else {
            alert('Invalid username or password!');
        }
    });

    // 注销
    logoutBtn.addEventListener('click', () => {
        loginBtn.style.display = 'inline-block';
        userInfo.style.display = 'none';
        loginForm.reset();
        alert('Logged out successfully!');
    });

    // 链接点击（暂时只是alert）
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

/**
 * 初始化滚动效果
 */
function initScrollEffects() {
    // 导航栏滚动效果
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 26, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 26, 0.95)';
            navbar.style.backdropFilter = 'blur(15px)';
        }
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
