// Contenido del body
function setupBodyStyles() {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.backgroundColor = '#1a1a2e';
    document.body.style.fontFamily = 'Outfit, sans-serif';
    document.body.style.color = 'white';
    document.body.style.minHeight = '100vh';
    document.body.style.display = 'flex';
    document.body.style.alignItems = 'center';
    document.body.style.justifyContent = 'center';
}

// Contenedor principal
function createMainContainer() {
    const main = document.createElement('main');
    main.style.padding = '40px 20px';
    main.style.textAlign = 'center';
    main.style.maxWidth = '1200px';
    main.style.width = '100%';
    return main;
}

//título principal
function createMainTitle() {
    const title = document.createElement('h1');
    title.textContent = 'Quality feedbacks for';
    title.style.fontSize = '3.5rem';
    title.style.fontWeight = '600';
    title.style.margin = '0 0 10px 0';
    title.style.lineHeight = '1.2';
    
    //segunda línea del título
    const subtitle = document.createElement('span');
    subtitle.textContent = 'your SaaS products';
    subtitle.style.display = 'block';
    
    title.appendChild(subtitle);
    return title;
}

//subtítulo 
function createSubtitle() {
    const subtitle = document.createElement('p');
    subtitle.textContent = 'The blocks & components you need';
    subtitle.style.fontSize = '1.2rem';
    subtitle.style.color = '#8892b0';
    subtitle.style.margin = '0 0 60px 0';
    subtitle.style.fontWeight = '400';
    return subtitle;
}

//ícono circular
function createIcon(emoji, bgColor) {
    const iconContainer = document.createElement('div');
    iconContainer.style.width = '60px';
    iconContainer.style.height = '60px';
    iconContainer.style.borderRadius = '50%';
    iconContainer.style.backgroundColor = bgColor;
    iconContainer.style.display = 'flex';
    iconContainer.style.alignItems = 'center';
    iconContainer.style.justifyContent = 'center';
    iconContainer.style.fontSize = '24px';
    iconContainer.style.marginBottom = '20px';
    iconContainer.textContent = emoji;
    return iconContainer;
}

//imagen para la tarjeta
function createCardImage(imageSrc, altText) {
    const imgContainer = document.createElement('div');
    imgContainer.style.width = '100%';
    imgContainer.style.height = '200px';
    imgContainer.style.borderRadius = '8px';
    imgContainer.style.overflow = 'hidden';
    imgContainer.style.marginTop = '20px';
    
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = altText;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    
    imgContainer.appendChild(img);
    return imgContainer;
}

//tarjeta individual
function createCard(emoji, bgColor, title, description, imageSrc, altText) {
    const card = document.createElement('article');
    card.style.backgroundColor = '#212936';
    card.style.borderRadius = '12px';
    card.style.padding = '30px 25px';
    card.style.textAlign = 'left';
    card.style.height = '400px';
    card.style.width = '300px';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    
    const icon = createIcon(emoji, bgColor);
    card.appendChild(icon);
    
    //título de la tarjeta
    const cardTitle = document.createElement('h3');
    cardTitle.textContent = title;
    cardTitle.style.fontSize = '1.4rem';
    cardTitle.style.fontWeight = '600';
    cardTitle.style.margin = '0 0 15px 0';
    cardTitle.style.color = 'white';
    cardTitle.style.lineHeight = '1.3';
    card.appendChild(cardTitle);
    
    //descripción
    const cardDesc = document.createElement('p');
    cardDesc.textContent = description;
    cardDesc.style.fontSize = '1rem';
    cardDesc.style.color = '#8892b0';
    cardDesc.style.lineHeight = '1.5';
    cardDesc.style.margin = '0 0 auto 0';
    card.appendChild(cardDesc);

    const cardImage = createCardImage(imageSrc, altText);
    card.appendChild(cardImage);
    
    return card;
}

//contenedor de las tarjetas
function createCardsContainer() {
    const container = document.createElement('section');
    container.style.display = 'flex';
    container.style.gap = '30px';
    container.style.maxWidth = '1200px';
    container.style.margin = '0 auto';
    container.style.justifyContent = 'center';
    return container;
}

// Función principal - crea toda la página
function crearPagina() {
    // Estilos del body
    setupBodyStyles();
    const main = createMainContainer();
    const mainTitle = createMainTitle();
    const subtitle = createSubtitle();
    
    // Creacion de  las tres tarjetas con sus respectivos datos
    const card1 = createCard(
        '😎',
        '#FCEED8',
        'Collect Feedback at Multiple Touchpoints',
        'Provide a comprehensive understanding of the customer experience.',
        'https://www.businessempresarial.com.pe/wp-content/uploads/2023/08/trabajo-en-equipo.jpg',
        'Business meeting discussion'
    );
    
    const card2 = createCard(
        '🧐',
        '#DEE9FC',
        'Ask Targeted and Specific Questions',
        'Avoid vague or open-ended questions that may not yield actionable insights.',
        'https://asispa.org/wp-content/uploads/2023/09/trabajo-en-equipo-1080x675.jpeg',
        'Team collaboration and discussion'
    );
    
    const card3 = createCard(
        '🤓',
        '#FCEED8',
        'Prioritize and Respond to Feedback',
        'Communicate the changes or improvements you\'ve made in response to their feedback.',
        'https://www.blita.com/hs-fs/hubfs/reunion%20blog.png?width=1298&name=reunion%20blog.png',
        'Professional presentation'
    );
    
    //Contenedor de las tarjetas 
    const cardsContainer = createCardsContainer();
    cardsContainer.appendChild(card1);
    cardsContainer.appendChild(card2);
    cardsContainer.appendChild(card3);
    
    // Agrupacion de los Elementos
    main.appendChild(mainTitle);
    main.appendChild(subtitle);
    main.appendChild(cardsContainer);
    
    document.body.appendChild(main);
}
crearPagina();