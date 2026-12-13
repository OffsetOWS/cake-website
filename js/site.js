{
  const menu = {
    cakes: [
      ['Birthday cakes', 'gold', 'Buttercream cake with gold butterflies', 'Custom colours, toppers and piping for the birthday table.', 'Birthday cake'],
      ['Tiered and wedding', 'chef', 'Five-tier white cake with a lit spiral', 'Stacked cakes for weddings and larger celebrations.', 'Tiered or wedding cake'],
      ['Themed and custom', 'class', 'School-themed cake with pupils’ names', 'Personalised cakes with names, colours or a theme.', 'Themed or custom cake'],
      ['Wafer-paper cakes', 'wafer', 'Wafer-paper cake with pink flowers and gold candles', 'Layers of wafer-paper ruffles and delicate decoration.'],
      ['Drip cakes', 'drip', 'Two-tier chocolate drip cake with lilac piping', 'Chocolate drips finished with buttercream piping.'],
      ['Pearl and gold', 'pearl', 'White buttercream cake with gold spheres and pearls', 'Combed buttercream with pearl and gold accents.'],
      ['Loaf cakes', 'loaves', 'Red velvet and marble loaf cakes in foil trays', 'Red velvet and marble loaves to slice and share.']
    ],
    pastries: [
      ['Meat pies', 'pies', 'Row of golden baked meat pies', 'Savoury meat pies with golden pastry.'],
      ['Milky doughnuts', 'milky', 'Doughnuts dusted in milk powder in a white box', 'Soft doughnuts coated in milk powder.'],
      ['Cupcakes', 'cupcakes', 'Individually wrapped vanilla cupcakes', 'Vanilla cupcakes for gifts and gatherings.'],
      ['Chin chin', 'chinchin', 'Three branded jars of chin chin', 'Crunchy chin chin in labelled jars.'],
      ['Buns', 'buns', 'Golden buns arranged in a tray', 'Golden buns to share with a crowd.']
    ],
    'small-chops': [
      ['Mixed party tray', 'chops', 'Tray of puff-puff, samosas and spring rolls', 'Puff-puff, samosas and spring rolls on one tray.', 'Small chops tray'],
      ['Puff-puff', 'puff', 'Golden puff-puff', 'Soft, golden rounds for sharing.'],
      ['Samosa', 'samosa', 'Fried samosas', 'Crisp, savoury pastry triangles.'],
      ['Spring rolls', 'rolls', 'Fried spring rolls', 'Crisp rolls for the party table.']
    ]
  };

  for (const group of document.querySelectorAll('.menu-group')) {
    group.querySelector('.menu-grid').innerHTML = menu[group.id].map(([name, photo, alt, description, order = name]) => `
      <article class="menu-card">
        <div class="ph"><img src="img/${photo}.jpg" alt="${alt}" loading="lazy"></div>
        <div class="menu-card-body">
          <h3>${name}</h3>
          <p>${description}</p>
          <a class="link" href="order.html?w=${encodeURIComponent(order)}" aria-label="Ask about ${name}">Ask about this <span aria-hidden="true">→</span></a>
        </div>
      </article>`).join('');
  }

  const work = [
    ['chef', 'Five-tier white cake with a lit spiral', 'Five-tier spiral', 'Fondant tiers, pearl piping, warm-white lights.'],
    ['wafer', 'Wafer-paper sheet cake with pink flowers and gold candles', 'Wafer ruffle sheet', 'Torn wafer paper, dried baby’s breath, gold tapers.'],
    ['gold', 'White buttercream cake with gold butterflies', 'Gold butterflies', 'Combed buttercream, piped ruffles, gold spheres.'],
    ['class', 'Round school cake with pencils, books and pupils’ names', 'Class celebration', 'Edible prints and a name for every pupil.'],
    ['drip', 'Two-tier lemon buttercream cake with chocolate drip', 'Two-tier drip', 'Chocolate drip with lilac rosette borders.'],
    ['wafer2', 'Small round wafer-paper cake with a gold topper', 'Petite wafer round', 'The same ruffle finish on a small single tier.'],
    ['pearl', 'Tall white cake with gold spheres and a gold butterfly', 'Pearl and gold', 'Combed buttercream, gold pearls, shell-piped base.'],
    ['loaves', 'Red velvet and marble loaf cakes in foil trays', 'Red velvet and marble', 'Loaf cakes swirled by hand, baked in foil trays.'],
    ['chinchin', 'Branded jars of chin chin', 'Chin chin jars', 'Crunchy chin chin, sealed in labelled BCS jars.']
  ];
  const gallery = document.querySelector('#grid');
  if (gallery) {
    const photos = gallery.dataset.featured
      ? gallery.dataset.featured.split(' ').map(id => work.find(([photo]) => photo === id))
      : work;
    gallery.innerHTML = photos.map(([photo, alt, name, description]) => `
      <figure>
        <div class="ph"><img src="img/${photo}.jpg" alt="${alt}" loading="lazy"></div>
        <figcaption><b>${name}</b><span>${description}</span></figcaption>
      </figure>`).join('');
  }

  const byId = id => document.getElementById(id);
  const form = byId('f');
  if (form) {
    const name = byId('nm');
    const date = byId('dt');
    const order = byId('it');
    const servings = byId('ppl');
    const notes = byId('msg');
    const send = byId('send');
    const setMessage = () => {
      const lines = ['Hello Beeroh Cakes & Surprise, I’d like to ask about an order.'];
      if (name.value.trim()) lines.push('Name: ' + name.value.trim());
      lines.push('Order: ' + order.value);
      if (date.value) {
        const [year, month, day] = date.value.split('-').map(Number);
        const formatted = new Date(year, month - 1, day).toLocaleDateString('en-GB', {
          weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'
        });
        lines.push('Date: ' + formatted);
      }
      if (servings.value.trim()) lines.push('Guests or servings: ' + servings.value.trim());
      if (notes.value.trim()) lines.push('Notes: ' + notes.value.trim());
      send.href = 'https://wa.me/2348119858053?text=' + encodeURIComponent(lines.join('\n'));
    };
    const today = new Date();
    date.min = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');
    const selected = new URLSearchParams(location.search).get('w');
    if (Array.from(order.options).some(option => option.value === selected)) order.value = selected;
    form.addEventListener('input', setMessage);
    form.addEventListener('change', setMessage);
    form.addEventListener('submit', event => event.preventDefault());
    send.addEventListener('click', setMessage);
    window.addEventListener('pageshow', setMessage);
    setMessage();
  }

  byId('yr').textContent = new Date().getFullYear();

  const lightbox = byId('lb');
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('p');
  const previous = lightbox.querySelector('.lp');
  const next = lightbox.querySelector('.ln');
  const closeButton = lightbox.querySelector('.x');
  let photos = [];
  let current = 0;
  let trigger;

  const show = () => {
    const image = photos[current];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;
    previous.hidden = next.hidden = photos.length < 2;
  };
  const open = image => {
    const group = image.closest('#grid, .menu-card, .portrait');
    photos = Array.from(group.querySelectorAll('img'));
    current = photos.indexOf(image);
    trigger = image;
    show();
    lightbox.classList.add('on');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  };
  const close = () => {
    lightbox.classList.remove('on');
    document.body.style.overflow = '';
    lightboxImage.removeAttribute('src');
    trigger.focus();
  };
  const step = direction => {
    current = (current + direction + photos.length) % photos.length;
    show();
  };
  for (const image of document.querySelectorAll('#grid img, .menu-card img, .portrait img')) {
    image.classList.add('zoomable');
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.addEventListener('click', () => open(image));
    image.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      open(image);
    });
  }
  closeButton.addEventListener('click', close);
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('on')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key !== 'Tab') return;
    const buttons = Array.from(lightbox.querySelectorAll('button:not([hidden])'));
    const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
    if (document.activeElement === edge) {
      event.preventDefault();
      if (event.shiftKey) buttons.at(-1).focus();
      else buttons[0].focus();
    }
  });

  const prefetched = new Set();
  const warmPage = event => {
    const link = event.target.closest('a[href$=".html"]');
    if (!link || prefetched.has(link.href) || link.href === location.href.split(/[?#]/)[0]) return;
    prefetched.add(link.href);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = link.href;
    document.head.appendChild(hint);
  };
  document.addEventListener('pointerover', warmPage, { passive: true });
  document.addEventListener('touchstart', warmPage, { passive: true });
}
