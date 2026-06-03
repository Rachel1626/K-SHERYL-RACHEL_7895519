// ===== 1. JavaScript Basics & Setup =====
console.log("Welcome to the Community Portal");
window.addEventListener('load', () => {
    alert("Welcome to the Community Portal! Page fully loaded.");
    loadSavedPreference();
    renderEvents();
});

// ===== 2. Data Types, Variables, and Operators =====
const PORTAL_NAME = "Community Portal";
const APP_VERSION = "1.0";
let availableSeats = 50;

// ===== 5. Objects / Constructor =====
class Event {
    constructor(id, name, date, category, seats, fee) {
        this.id = id;
        this.name = name;
        this.date = date;
        this.category = category;
        this.seats = seats;
        this.fee = fee;
    }
    checkAvailability() {
        return this.seats > 0 && new Date(this.date) > new Date();
    }
    register() {
        if (!this.checkAvailability()) throw new Error(`"${this.name}" is full or has passed.`);
        this.seats--;
        availableSeats--;
        return `${this.name} — Registration confirmed!`;
    }
}

// ===== 6. Array of Events =====
let events = [
    new Event(1, "Summer Music Concert", "2026-07-15", "music", 20, 25),
    new Event(2, "Baking Workshop", "2026-06-20", "workshop", 10, 10),
    new Event(3, "Community Soccer", "2026-06-25", "sports", 30, 15),
    new Event(4, "Food Festival", "2026-08-10", "food", 50, 20),
    new Event(5, "Jazz Night", "2026-09-05", "music", 15, 25),
    new Event(6, "Pottery Workshop", "2026-07-30", "workshop", 12, 10),
];

// ===== 3. Conditionals, Loops, Error Handling =====
function getValidEvents(eventList) {
    const valid = [];
    eventList.forEach(e => {
        if (e.checkAvailability()) {
            valid.push(e);
        }
    });
    return valid;
}

// ===== 4. Functions, Scope, Closures =====
function addEvent(name, date, category, seats, fee) {
    const id = events.length + 1;
    const newEvent = new Event(id, name, date, category, seats, fee);
    events.push(newEvent);
    renderEvents();
    return newEvent;
}

function registerUser(eventId) {
    try {
        const event = events.find(e => e.id === eventId);
        if (!event) throw new Error("Event not found.");
        const msg = event.register();
        renderEvents();
        return msg;
    } catch (err) {
        console.error("Registration error:", err.message);
        return `Error: ${err.message}`;
    }
}

// Closure: track registrations per category
function createCategoryTracker() {
    const counts = {};
    return {
        increment(category) {
            counts[category] = (counts[category] || 0) + 1;
        },
        getCount(category) {
            return counts[category] || 0;
        },
        getAll() {
            return { ...counts };
        }
    };
}
const categoryTracker = createCategoryTracker();

function filterEventsByCategory(category, callback) {
    const filtered = events.filter(e => e.category === category || !category);
    return callback(filtered);
}

// ===== 7. DOM Manipulation =====
function renderEvents(filtered) {
    const list = document.getElementById('eventList');
    const data = filtered || getValidEvents(events);
    list.innerHTML = '';
    data.forEach(event => {
        const card = document.createElement('div');
        card.className = 'eventCard';
        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Category:</strong> ${event.category}</p>
            <p><strong>Fee:</strong> $${event.fee}</p>
            <p><strong>Seats:</strong> ${event.seats}</p>
            <button class="cta-button" onclick="handleRegister(${event.id})">Register</button>
        `;
        list.appendChild(card);
    });
}

// ===== 8. Event Handling =====
function handleRegister(eventId) {
    const result = registerUser(eventId);
    alert(result);
    document.getElementById('regOutput').textContent = result;
    document.getElementById('regOutput').style.background = result.includes('Error') ? '#f8d7da' : '#d4edda';
}

// Keydown quick search
document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        const char = e.key.toLowerCase();
        const matching = events.filter(ev => ev.name.toLowerCase().startsWith(char));
        if (matching.length) renderEvents(matching);
    }
});

// ===== 9. Async JS with fetch =====
const MOCK_API = 'https://jsonplaceholder.typicode.com/posts';

function fetchEventsMock() {
    const spinner = document.getElementById('eventList');
    spinner.innerHTML = '<div class="spinner"></div>';

    fetch(MOCK_API)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            console.log('Fetched mock data:', data.slice(0, 3));
            // Use local events for rendering but show fetch success
            renderEvents();
        })
        .catch(err => {
            console.error('Fetch error:', err.message);
            renderEvents();
        });
}

async function fetchEventsAsync() {
    const spinner = document.getElementById('eventList');
    spinner.innerHTML = '<div class="spinner"></div>';
    try {
        const response = await fetch(MOCK_API);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        console.log('Async fetch data:', data.slice(0, 3));
    } catch (err) {
        console.error('Async fetch error:', err.message);
    }
    renderEvents();
}

// ===== 10. Modern JS Features =====
function createEventCard({ name, date, category, fee, seats } = {}) {
    const defaultEvent = { name: 'TBD', date: 'TBD', category: 'general', fee: 0, seats: 0 };
    const ev = { ...defaultEvent, name, date, category, fee, seats };
    return `${ev.name} — $${ev.fee} (${ev.seats} seats)`;
}

// Spread operator: clone before filter
function getMusicEvents() {
    const cloned = [...events];
    return cloned.filter(e => e.category === 'music');
}

// ===== 11. Form Handling =====
function handleRegistration(event) {
    event.preventDefault();
    const form = document.getElementById('regForm');
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const evType = form.elements['eventType'].value;

    let errors = [];
    if (!name) errors.push('Name is required.');
    if (!email.includes('@')) errors.push('Valid email is required.');
    if (!evType) errors.push('Please select an event type.');

    if (errors.length) {
        alert(errors.join('\n'));
        return;
    }

    const output = document.getElementById('regOutput');
    output.textContent = `Thank you, ${name}! Registration for ${evType} event confirmed. We\'ll email ${email}.`;
    output.style.background = '#d4edda';
    output.style.color = '#155724';

    // 12. AJAX - POST to mock API
    postRegistration({ name, email, eventType: evType });
}

async function postRegistration(data) {
    console.log('Submitting registration:', data);
    try {
        const response = await fetch(MOCK_API, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        });
        const result = await response.json();
        console.log('POST response:', result);
    } catch (err) {
        console.error('POST error:', err.message);
    }
}

// ===== Form Event Handlers =====
function showConfirm() {
    console.log('Register button clicked');
}

function validatePhone(input) {
    const errorSpan = document.getElementById('phoneError');
    const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
    if (input.value && !phoneRegex.test(input.value)) {
        errorSpan.textContent = 'Format: 123-456-7890';
    } else {
        errorSpan.textContent = '';
    }
}

function displayEventFee(value) {
    const fees = { music: 25, workshop: 10, sports: 15, food: 20 };
    const fee = fees[value] || 0;
    document.getElementById('feeDisplay').textContent = `Selected fee: $${fee}`;
    // Save preference
    savePreference(value);
}

function showFeedbackConfirm() {
    alert('Thank you for your feedback!');
    console.log('Feedback submitted');
}

// ===== Image enlarge on double-click =====
function enlargeImage(img) {
    img.classList.toggle('enlarged');
}

// ===== Character counting =====
function countChars(textarea) {
    document.getElementById('charCount').textContent = textarea.value.length;
}

// ===== Video event =====
function showMessage(msg) {
    document.getElementById('videoStatus').textContent = msg;
    console.log('Video event:', msg);
}

// ===== 7. Video / beforeunload =====
window.addEventListener('beforeunload', (e) => {
    const form = document.getElementById('regForm');
    if (form) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ===== 8. localStorage / sessionStorage =====
function savePreference(value) {
    if (value) {
        localStorage.setItem('preferredEventType', value);
        sessionStorage.setItem('lastVisit', new Date().toISOString());
        console.log('Preference saved:', value);
    }
}

function loadSavedPreference() {
    const saved = localStorage.getItem('preferredEventType');
    if (saved) {
        const select = document.getElementById('prefEventType');
        const regSelect = document.getElementById('eventType');
        if (select) select.value = saved;
        if (regSelect) regSelect.value = saved;
        console.log('Loaded saved preference:', saved);
    }
}

function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    document.getElementById('prefEventType').value = '';
    alert('All preferences cleared!');
    console.log('Preferences cleared');
}

// ===== 9. Geolocation =====
function findNearbyEvents() {
    const resultDiv = document.getElementById('locationResult');

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    resultDiv.innerHTML = '<div class="spinner"></div><p>Locating you...</p>';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            resultDiv.innerHTML = `
                <p><strong>Your Location:</strong></p>
                <p>Latitude: ${latitude.toFixed(6)}</p>
                <p>Longitude: ${longitude.toFixed(6)}</p>
                <p>Nearest events are being loaded...</p>
            `;
            console.log('Geolocation success:', latitude, longitude);
        },
        (error) => {
            let msg = '';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    msg = 'Permission denied. Please enable location access.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    msg = 'Location unavailable. Try again.';
                    break;
                case error.TIMEOUT:
                    msg = 'Request timed out. Please try again.';
                    break;
                default:
                    msg = 'An unknown error occurred.';
            }
            resultDiv.innerHTML = `<p class="error">${msg}</p>`;
            console.error('Geolocation error:', msg);
        },
        options
    );
}

// ===== Category filter (onchange) =====
document.addEventListener('DOMContentLoaded', () => {
    const filterSelect = document.createElement('select');
    filterSelect.id = 'categoryFilter';
    filterSelect.style.cssText = 'margin: 10px auto; display: block; max-width: 300px; padding: 8px; font-size: 1em;';
    filterSelect.innerHTML = `
        <option value="">All Categories</option>
        <option value="music">Music</option>
        <option value="workshop">Workshop</option>
        <option value="sports">Sports</option>
        <option value="food">Food</option>
    `;
    filterSelect.addEventListener('change', function() {
        filterEventsByCategory(this.value, renderEvents);
    });

    const eventsSection = document.getElementById('events');
    eventsSection.insertBefore(filterSelect, document.getElementById('eventList'));

    // Fetch mock data on load
    fetchEventsAsync();
});

// ===== Demonstrate Object.entries() =====
function logEventDetails() {
    const sampleEvent = events[0];
    if (sampleEvent) {
        console.log('Event entries using Object.entries():');
        Object.entries(sampleEvent).forEach(([key, value]) => {
            console.log(`  ${key}: ${value}`);
        });
    }
}
logEventDetails();

// ===== Demonstrate .map() for display cards =====
function getEventDisplayCards() {
    return getValidEvents(events).map(e => {
        return `"${e.name}" on ${e.date} — $${e.fee} (${e.category})`;
    });
}
console.log('Event display cards (map):', getEventDisplayCards());

// ===== 13. Debug - Expose vars for DevTools =====
console.log('Debug: events array', events);
console.log('Debug: music events', getMusicEvents());
console.log('Debug: category counts', categoryTracker.getAll());
