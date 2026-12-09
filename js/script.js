const sampleProperties = [
    {id:1, title:"Modern Family House", type:"House", location:"Bole, Addis Ababa", price:35000, beds:3, baths:2, description:"A comfortable family home.", image:"house.jpg"},
    {id:2, title:"City View Apartment", type:"Apartment", location:"Kazanchis, Addis Ababa", price:25000, beds:2, baths:1, description:"A modern apartment for a small family.", image:"apartment.jpg"},
    {id:3, title:"Business Office Space", type:"Commercial", location:"Mexico, Addis Ababa", price:50000, beds:0, baths:1, description:"A flexible space for an office or small business.", image:"commercial.jpg"},
    {id:4, title:"Spacious Family Villa", type:"House", location:"Summit, Addis Ababa", price:42000, beds:4, baths:3, description:"A spacious family home.", image:"house.jpg"},
    {id:5, title:"Central Apartment", type:"Apartment", location:"Piazza, Addis Ababa", price:22000, beds:1, baths:1, description:"An apartment close to shops.", image:"apartment.jpg"},
    {id:6, title:"Retail Shop Unit", type:"Commercial", location:"Sar Bet, Addis Ababa", price:30000, beds:0, baths:1, description:"A shop space for a small business.", image:"commercial.jpg"}
];

const isPage = location.pathname.includes("/pages/");
const imagePath = name => (isPage ? "../image/" : "image/") + name;

function readData(key, fallback) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data === null ? fallback : data;
    } catch {
        return fallback;
    }
}

function getProperties() {
    return readData("ethioRentProperties", sampleProperties);
}

function getRequests() {
    return readData("ethioRentRequests", []);
}

function saveProperties(items) {
    localStorage.setItem("ethioRentProperties", JSON.stringify(items));
}

function money(price) {
    return Number(price || 0).toLocaleString("en-US") + " ETB / month";
}

function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[char]);
}

function propertyCard(p) {
    const link = (isPage ? "" : "pages/") + "property-details.html?id=" + encodeURIComponent(p.id);

    return `
        <article class="property-card">
            <img src="${imagePath(safe(p.image || "house.jpg"))}" alt="${safe(p.title)}"
                 onerror="this.onerror=null;this.src='${imagePath("house.jpg")}';">
            <div class="property-info">
                <span class="tag">${safe(p.type)}</span>
                <h3>${safe(p.title)}</h3>
                <p class="muted">📍 ${safe(p.location)}</p>
                <p class="price">${money(p.price)}</p>
                <p class="muted">${Number(p.beds) || 0} bedrooms · ${Number(p.baths) || 0} bathrooms</p>
                <a class="btn" href="${link}">View Details</a>
            </div>
        </article>`;
}

function render(selector, items) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.innerHTML = items.length
        ? items.map(propertyCard).join("")
        : '<p class="empty-state">No properties found.</p>';
}

function setupMenu() {
    const button = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");

    if (button && nav) {
        button.addEventListener("click", () => {
            nav.classList.toggle("open");
            button.setAttribute("aria-expanded", nav.classList.contains("open"));
        });
    }
}

function setupHome() {
    render("#featured-properties", getProperties().slice(0, 3));

    const form = document.getElementById("home-search");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        localStorage.setItem("ethioRentSearch", JSON.stringify({
            location: document.getElementById("home-location").value.trim(),
            type: document.getElementById("home-type").value
        }));

        location.href = "pages/properties.html";
    });
}

function setupPropertyList() {
    const loc = document.getElementById("filter-location");
    const type = document.getElementById("filter-type");
    const price = document.getElementById("filter-price");
    const button = document.getElementById("filter-btn");

    if (!loc || !type || !price || !button) return;

    // Start with empty search fields every time the page loads.
    loc.value = "";
    type.value = "";
    price.value = "";

    function filter() {
        const search = loc.value.trim().toLowerCase();
        const maxPrice = Number(price.value);

        const items = getProperties().filter(p =>
            String(p.location).toLowerCase().includes(search) &&
            (!type.value || p.type === type.value) &&
            (!price.value || Number(p.price) <= maxPrice)
        );

        render("#property-list", items);
    }

    button.addEventListener("click", filter);
    loc.addEventListener("input", filter);
    type.addEventListener("change", filter);
    price.addEventListener("input", filter);

    filter();
}

function setupDetails() {
    const target = document.getElementById("property-detail");
    if (!target) return;

    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = getProperties().find(item => Number(item.id) === id);

    if (!p) {
        target.innerHTML = '<p class="empty-state">Property not found. Please return to the properties page.</p>';
        return;
    }

    target.innerHTML = `
        <div class="detail-layout">
            <img class="detail-image" src="${imagePath(safe(p.image || "house.jpg"))}"
                 alt="${safe(p.title)}"
                 onerror="this.onerror=null;this.src='${imagePath("house.jpg")}';">
            <div class="panel property-info">
                <span class="tag">${safe(p.type)}</span>
                <h2>${safe(p.title)}</h2>
                <p class="muted">📍 ${safe(p.location)}</p>
                <p class="price">${money(p.price)}</p>
                <p>${safe(p.description)}</p>
                <p class="muted">${Number(p.beds) || 0} bedrooms · ${Number(p.baths) || 0} bathrooms</p>
                <button class="btn" id="request-property">Send Rental Request</button>
                <p id="request-message" class="notice hidden"></p>
            </div>
        </div>`;

    document.getElementById("request-property").addEventListener("click", () => {
        const requests = getRequests();

        requests.push({
            id: Date.now(),
            propertyId: p.id,
            title: p.title,
            location: p.location,
            status: "Pending"
        });

        localStorage.setItem("ethioRentRequests", JSON.stringify(requests));

        const message = document.getElementById("request-message");
        message.textContent = "Your rental request has been saved.";
        message.classList.remove("hidden");
    });
}

function setupRequests() {
    const target = document.getElementById("request-list");
    if (!target) return;

    const requests = getRequests();

    target.innerHTML = requests.length ? `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr><th>Property</th><th>Location</th><th>Status</th></tr>
                </thead>
                <tbody>
                    ${requests.map(r => `
                        <tr>
                            <td>${safe(r.title)}</td>
                            <td>${safe(r.location)}</td>
                            <td>${safe(r.status)}</td>
                        </tr>`).join("")}
                </tbody>
            </table>
        </div>` : '<p class="empty-state">No rental requests yet.</p>';
}

function setupContact() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        document.getElementById("form-message").textContent =
            "Thank you. Your message was received in this demo.";

        form.reset();
    });
}

function setupAccount() {
    const login = document.getElementById("login-form");
    const register = document.getElementById("register-form");
    const showRegister = document.getElementById("show-register");
    const showLogin = document.getElementById("show-login");

    if (showRegister && login && register) {
        showRegister.addEventListener("click", event => {
            event.preventDefault();
            login.classList.add("hidden");
            register.classList.remove("hidden");
        });
    }

    if (showLogin && login && register) {
        showLogin.addEventListener("click", event => {
            event.preventDefault();
            register.classList.add("hidden");
            login.classList.remove("hidden");
        });
    }

    [login, register].forEach(form => {
        if (form) {
            form.addEventListener("submit", event => {
                event.preventDefault();
                alert("This is a demo. Real accounts need a secure backend.");
            });
        }
    });
}

function setupOwner() {
    const form = document.getElementById("add-property-form");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const items = getProperties();

        items.push({
            id: Date.now(),
            title: document.getElementById("property-title").value.trim(),
            type: document.getElementById("property-type").value,
            location: document.getElementById("property-location").value.trim(),
            price: Number(document.getElementById("property-price").value),
            beds: Number(document.getElementById("property-beds").value || 0),
            baths: Number(document.getElementById("property-baths").value || 0),
            description: document.getElementById("property-description").value.trim(),
            image: "house.jpg"
        });

        saveProperties(items);
        form.reset();

        document.getElementById("owner-message").textContent =
            "Property added successfully.";

        render("#owner-properties", items);
    });

    render("#owner-properties", getProperties());
}

function setupAdmin() {
    const target = document.getElementById("admin-properties");
    if (!target) return;

    const items = getProperties();

    target.innerHTML = `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr><th>Property</th><th>Type</th><th>Location</th><th>Monthly Price</th></tr>
                </thead>
                <tbody>
                    ${items.map(p => `
                        <tr>
                            <td>${safe(p.title)}</td>
                            <td>${safe(p.type)}</td>
                            <td>${safe(p.location)}</td>
                            <td>${money(p.price)}</td>
                        </tr>`).join("")}
                </tbody>
            </table>
        </div>`;

    const totalProperties = document.getElementById("total-properties");
    const totalRequests = document.getElementById("total-requests");

    if (totalProperties) totalProperties.textContent = items.length;
    if (totalRequests) totalRequests.textContent = getRequests().length;
}

document.addEventListener("DOMContentLoaded", () => {
    setupMenu();
    setupHome();
    setupPropertyList();
    setupDetails();
    setupRequests();
    setupContact();
    setupAccount();
    setupOwner();
    setupAdmin();
});
