(() => {
    'use strict';

    const KEYS = {
        properties: 'ethiorent.properties',
        users: 'ethiorent.users',
        requests: 'ethiorent.requests',
        session: 'ethiorent.session'
    };

    const seed = [
        { id:'p1', title:'Bright family house', type:'House', location:'Bole, Addis Ababa', price:28000, beds:3, baths:2, description:'A welcoming home with spacious rooms and convenient access to shops.', image:'house for rent.jpg' },
        { id:'p2', title:'Modern city apartment', type:'Apartment', location:'Kazanchis, Addis Ababa', price:18000, beds:2, baths:1, description:'Comfortable apartment close to offices, transport and cafes.', image:'apartment rent.jpg' },
        { id:'p3', title:'Commercial space', type:'Commercial', location:'Piazza, Addis Ababa', price:42000, beds:0, baths:1, description:'Flexible street-level space suitable for a growing business.', image:'commercial.jpg' },
        { id:'p4', title:'Villa with garden', type:'House', location:'Old Airport, Addis Ababa', price:35000, beds:4, baths:3, description:'A private villa with a garden and generous living space.', image:'villa for rent.jpg' },
        { id:'p5', title:'Two bedroom apartment', type:'Apartment', location:'Megenagna, Addis Ababa', price:22000, beds:2, baths:2, description:'A well-kept apartment in a convenient residential area.', image:'2 bedroom appartment rent.jpg' }
    ];

    const read = (key, fallback) => {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    };
    const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
    const properties = () => read(KEYS.properties, seed);
    const requests = () => read(KEYS.requests, []);
    const $ = id => document.getElementById(id);

    const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[ch]);
    const money = value => Number(value || 0).toLocaleString('en-US') + ' ETB / month';

    const root = location.pathname.includes('/pages/') ? '../' : '';
    const imagePath = name => /^https?:|^data:/.test(name || '')
        ? name
        : root + 'image/' + encodeURIComponent(name || 'house.jpg');

    function card(p) {
        return `
            <article class="property-card">
                <img src="${imagePath(p.image)}" alt="${esc(p.title)}" loading="lazy"
                     onerror="this.onerror=null;this.src='${imagePath('house.jpg')}';">
                <div class="property-info">
                    <span class="tag">${esc(p.type)}</span>
                    <h3>${esc(p.title)}</h3>
                    <p class="muted">📍 ${esc(p.location)}</p>
                    <p class="price">${money(p.price)}</p>
                    <p class="muted">${Number(p.beds) || 0} bedrooms · ${Number(p.baths) || 0} bathrooms</p>
                    <a class="btn" href="${root}pages/property-details.html?id=${encodeURIComponent(p.id)}">View Details</a>
                </div>
            </article>`;
    }

    function renderCards(id, list) {
        const el = $(id);
        if (el) el.innerHTML = list.length
            ? list.map(card).join('')
            : '<p class="empty-state">No properties match your search.</p>';
    }

    function setupMenu() {
        $('menu-toggle')?.addEventListener('click', () => {
            const open = $('main-nav').classList.toggle('open');
            $('menu-toggle').setAttribute('aria-expanded', String(open));
        });
    }

    function setupHome() {
        renderCards('featured-properties', properties().slice(0, 3));

        $('home-search')?.addEventListener('submit', e => {
            e.preventDefault();
            const q = new URLSearchParams({
                location: $('home-location').value.trim(),
                type: $('home-type').value
            });
            location.href = 'pages/properties.html?' + q;
        });
    }

    function setupPropertyList() {
        if (!$('property-list')) return;

        const q = new URLSearchParams(location.search);
        $('filter-location').value = q.get('location') || '';
        $('filter-type').value = q.get('type') || '';

        const apply = () => {
            const search = $('filter-location').value.trim().toLowerCase();
            const maxPrice = Number($('filter-price').value);
            renderCards('property-list', properties().filter(p =>
                (!search || p.location.toLowerCase().includes(search)) &&
                (!$('filter-type').value || p.type === $('filter-type').value) &&
                (!maxPrice || Number(p.price) <= maxPrice)
            ));
        };

        $('filter-btn').addEventListener('click', apply);
        $('filter-location').addEventListener('input', apply);
        $('filter-type').addEventListener('change', apply);
        $('filter-price').addEventListener('input', apply);
        apply();
    }

    function setupDetails() {
        const target = $('property-detail');
        if (!target) return;

        const id = new URLSearchParams(location.search).get('id');
        const p = properties().find(item => String(item.id) === id);

        if (!p) {
            target.innerHTML = '<p class="empty-state">Property not found. <a class="text-link" href="properties.html">Browse listings</a>.</p>';
            return;
        }

        target.innerHTML = `
            <div class="detail-layout">
                <img class="detail-image" src="${imagePath(p.image)}" alt="${esc(p.title)}"
                     onerror="this.onerror=null;this.src='${imagePath('house.jpg')}';">
                <div class="panel property-info">
                    <span class="tag">${esc(p.type)}</span>
                    <h2>${esc(p.title)}</h2>
                    <p class="muted">📍 ${esc(p.location)}</p>
                    <p class="price">${money(p.price)}</p>
                    <p>${esc(p.description)}</p>
                    <p class="muted">${Number(p.beds) || 0} bedrooms · ${Number(p.baths) || 0} bathrooms</p>
                    <button class="btn" id="request-property">Send Rental Request</button>
                    <p id="request-message" class="notice hidden"></p>
                </div>
            </div>`;

        $('request-property').addEventListener('click', () => {
            const user = read(KEYS.session, null);
            if (!user) {
                location.href = 'account.html';
                return;
            }

            const all = requests();
            all.push({
                id: Date.now(),
                propertyId: p.id,
                title: p.title,
                location: p.location,
                tenant: user.name,
                email: user.email,
                status: 'Pending'
            });
            save(KEYS.requests, all);

            const message = $('request-message');
            message.textContent = 'Your rental request has been sent.';
            message.classList.remove('hidden');
        });
    }

    function setupRequests() {
        const target = $('request-list');
        if (!target) return;

        const all = requests();
        target.innerHTML = all.length ? `
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th>Property</th><th>Location</th><th>Requested by</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        ${all.map(r => `
                            <tr>
                                <td>${esc(r.title || r.propertyTitle)}</td>
                                <td>${esc(r.location || '')}</td>
                                <td>${esc(r.tenant ? `${r.tenant} (${r.email})` : 'Guest')}</td>
                                <td>${esc(r.status)}</td>
                            </tr>`).join('')}
                    </tbody>
                </table>
            </div>` : '<p class="empty-state">No rental requests yet.</p>';
    }

    function setupAccount() {
        const login = $('login-form');
        const register = $('register-form');
        if (!login || !register) return;

        $('show-register')?.addEventListener('click', e => {
            e.preventDefault();
            login.classList.add('hidden');
            register.classList.remove('hidden');
        });
        $('show-login')?.addEventListener('click', e => {
            e.preventDefault();
            register.classList.add('hidden');
            login.classList.remove('hidden');
        });

        const startSession = user => {
            save(KEYS.session, { name: user.name, email: user.email, role: user.role });
            location.href = user.role === 'Owner' ? 'owner-dashboard.html'
                : user.role === 'Admin' ? 'admin-dashboard.html'
                : 'properties.html';
        };

        register.addEventListener('submit', e => {
            e.preventDefault();
            const users = read(KEYS.users, []);
            const email = $('register-email').value.trim().toLowerCase();

            if (users.some(u => u.email === email)) {
                alert('An account with this email already exists.');
                return;
            }

            const user = {
                name: $('register-name').value.trim(),
                email,
                password: $('register-password').value,
                role: $('register-role').value
            };
            users.push(user);
            save(KEYS.users, users);
            startSession(user);
        });

        login.addEventListener('submit', e => {
            e.preventDefault();
            const email = $('login-email').value.trim().toLowerCase();
            const password = $('login-password').value;
            const user = read(KEYS.users, []).find(u => u.email === email && u.password === password);

            if (!user) {
                alert('Email or password is incorrect.');
                return;
            }
            startSession(user);
        });
    }

    function setupOwner() {
        const form = $('add-property-form');
        if (!form) return;

        renderCards('owner-properties', properties());

        form.addEventListener('submit', e => {
            e.preventDefault();
            const all = properties();
            all.unshift({
                id: 'p' + Date.now(),
                title: $('property-title').value.trim(),
                type: $('property-type').value,
                location: $('property-location').value.trim(),
                price: Number($('property-price').value),
                beds: Number($('property-beds').value || 0),
                baths: Number($('property-baths').value || 0),
                description: $('property-description').value.trim(),
                image: 'house.jpg'
            });
            save(KEYS.properties, all);
            form.reset();
            $('owner-message').textContent = 'Property added successfully.';
            renderCards('owner-properties', all);
        });
    }

    function setupAdmin() {
        const target = $('admin-properties');
        if (!target) return;

        const render = () => {
            const all = properties();
            $('total-properties').textContent = all.length;
            $('total-requests').textContent = requests().length;
            target.innerHTML = all.length ? `
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr><th>Property</th><th>Type</th><th>Location</th><th>Monthly Price</th><th></th></tr>
                        </thead>
                        <tbody>
                            ${all.map(p => `
                                <tr>
                                    <td>${esc(p.title)}</td>
                                    <td>${esc(p.type)}</td>
                                    <td>${esc(p.location)}</td>
                                    <td>${money(p.price)}</td>
                                    <td><button class="btn btn-small" data-delete="${esc(p.id)}">Remove</button></td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>` : '<p class="empty-state">No listings yet.</p>';
        };
        target.addEventListener('click', e => {
            const id = e.target.dataset.delete;
            if (!id) return;
            save(KEYS.properties, properties().filter(p => String(p.id) !== id));
            render();
        });
        render();
    }
    function setupContact() {
        $('contact-form')?.addEventListener('submit', e => {
            e.preventDefault();
            $('form-message').textContent = 'Thank you. Your message was received in this demo.';
            e.target.reset();
        });
    }
    function init() {
        setupMenu();
        setupHome();
        setupPropertyList();
        setupDetails();
        setupRequests();
        setupAccount();
        setupOwner();
        setupAdmin();
        setupContact();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
