// Cards component
const CARD_DATA = [
    {
        id: 1,
        title: 'Modern JavaScript',
        description: 'Learn about modern JavaScript features and best practices.',
        image: 'https://picsum.photos/300/200?random=1',
        content: 'Explore the latest JavaScript features including ES6+ syntax, async/await, modules, and more.'
    },
    {
        id: 2,
        title: 'CSS Variables',
        description: 'Explore the power of CSS custom properties for theming.',
        image: 'https://picsum.photos/300/200?random=2',
        content: 'Learn how to use CSS custom properties (variables) for dynamic theming, responsive design, and maintainable stylesheets.'
    },
    {
        id: 3,
        title: 'Web Components',
        description: 'Build reusable components with native web technologies.',
        image: 'https://picsum.photos/300/200?random=3',
        content: 'Discover how to create reusable, encapsulated components using native web technologies like Custom Elements and Shadow DOM.'
    }
];

export const initCards = () => {
    const cardContainer = document.querySelector('.card-container');
    
    // Create and append cards
    CARD_DATA.forEach(card => {
        const cardElement = createCard(card);
        cardContainer.appendChild(cardElement);
    });
};

const createCard = (card) => {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    
    cardElement.innerHTML = `
        <img src="${card.image}" alt="${card.title}" class="card-image" loading="lazy">
        <h3 class="card-title">${card.title}</h3>
        <p class="card-description">${card.description}</p>
        <button class="btn btn-primary card-button" data-card-id="${card.id}">
            Learn More
        </button>
    `;
    
    // Add click event listener to card button
    const button = cardElement.querySelector('.card-button');
    button.addEventListener('click', () => handleCardClick(card));
    
    // Add keyboard accessibility
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick(card);
        }
    });
    
    return cardElement;
};

const handleCardClick = (card) => {
    const modalContent = `
        <h2>${card.title}</h2>
        <img src="${card.image}" alt="${card.title}" loading="lazy">
        <p>${card.description}</p>
        <p class="card-content">${card.content}</p>
    `;
    
    if (typeof window.showModal === 'function') {
        window.showModal(modalContent);
    } else {
        console.error('Modal functionality is not available');
    }
}; 