// =========================================
// FETCH API APP
// Autor: Wachimi
// Opis: Pobieranie danych z różnych API
// =========================================

// =========================================
// INICJALIZACJA - po załadowaniu strony
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    console.log('🌐 Fetch API App załadowana!');
});

// =========================================
// EVENT LISTENERS
// =========================================

function initEventListeners() {
    document.getElementById('fetchUserBtn').addEventListener('click', fetchRandomUser);
    document.getElementById('fetchQuoteBtn').addEventListener('click', fetchRandomQuote);
    document.getElementById('fetchCountryBtn').addEventListener('click', fetchCountry);
    document.getElementById('fetchPostsBtn').addEventListener('click', fetchPosts);
    
    // Enter w polach input
    document.getElementById('countryInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') fetchCountry();
    });
}

// =========================================
// FUNKCJE POMOCNICZE
// =========================================

function showLoader() {
    document.getElementById('globalLoader').classList.remove('hidden');
}

function hideLoader() {
    document.getElementById('globalLoader').classList.add('hidden');
}

function showResult(elementId, html, isError = false) {
    const el = document.getElementById(elementId);
    el.innerHTML = html;
    el.className = `result ${isError ? 'error' : 'success'}`;
}

function showError(elementId, message) {
    showResult(elementId, `❌ <strong>Błąd:</strong> ${message}`, true);
}

// =========================================
// 1. LOSOWY UŻYTKOWNIK
// =========================================

async function fetchRandomUser() {
    const btn = document.getElementById('fetchUserBtn');
    btn.disabled = true;
    showLoader();
    
    try {
        // Wysyłamy zapytanie do API
        const response = await fetch('https://randomuser.me/api/');
        
        // Sprawdzamy czy zapytanie się udało
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Zamieniamy odpowiedź na JSON
        const data = await response.json();
        const user = data.results[0];
        
        // Wyświetlamy dane
        const html = `
            <div class="user-card">
                <img src="${user.picture.large}" alt="Zdjęcie użytkownika">
                <div class="user-info">
                    <h3>${user.name.first} ${user.name.last}</h3>
                    <p>📧 ${user.email}</p>
                    <p>🌍 ${user.location.city}, ${user.location.country}</p>
                    <p>📅 Wiek: ${user.dob.age} lat</p>
                    <p>📞 ${user.phone}</p>
                </div>
            </div>
        `;
        
        showResult('userResult', html);
        
    } catch (error) {
        showError('userResult', `Nie udało się pobrać użytkownika. ${error.message}`);
    } finally {
        btn.disabled = false;
        hideLoader();
    }
}

// =========================================
// 2. LOSOWY CYTAT
// =========================================

async function fetchRandomQuote() {
    const btn = document.getElementById('fetchQuoteBtn');
    btn.disabled = true;
    showLoader();
    
    try {
        const response = await fetch('https://dummyjson.com/quotes/random');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const quote = await response.json();
        
        // dummyjson zwraca: { id, quote, author }
        const html = `
            <p class="quote-text">"${quote.quote}"</p>
            <p class="quote-author">— ${quote.author}</p>
        `;
        
        showResult('quoteResult', html);
        
    } catch (error) {
        showError('quoteResult', `Nie udało się pobrać cytatu. ${error.message}`);
    } finally {
        btn.disabled = false;
        hideLoader();
    }
}

// =========================================
// 3. INFORMACJE O KRAJU
// =========================================

async function fetchCountry() {
    const input = document.getElementById('countryInput').value.trim();
    const btn = document.getElementById('fetchCountryBtn');
    
    if (!input) {
        showError('countryResult', 'Wpisz nazwę kraju!');
        return;
    }
    
    btn.disabled = true;
    showLoader();
    
    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${input}`);
        
        if (!response.ok) {
            throw new Error('Nie znaleziono kraju');
        }
        
        const data = await response.json();
        const country = data[0];
        
        // Pobierz walutę
        const currencies = Object.values(country.currencies || {})
            .map(c => `${c.name} (${c.symbol})`)
            .join(', ');
        
        // Pobierz języki
        const languages = Object.values(country.languages || {}).join(', ');
        
        const html = `
            <div class="country-card">
                <div class="country-flag">${country.flag}</div>
                <div class="country-info">
                    <h3>${country.name.common}</h3>
                    <p>🏛️ Stolica: ${country.capital?.[0] || 'Brak danych'}</p>
                    <p>👥 Populacja: ${country.population.toLocaleString('pl-PL')}</p>
                    <p>📐 Powierzchnia: ${country.area.toLocaleString('pl-PL')} km²</p>
                    <p>💰 Waluta: ${currencies || 'Brak danych'}</p>
                    <p>🗣️ Języki: ${languages || 'Brak danych'}</p>
                    <p>🌍 Region: ${country.region}</p>
                </div>
            </div>
        `;
        
        showResult('countryResult', html);
        
    } catch (error) {
        showError('countryResult', `${error.message}. Spróbuj po angielsku (np. Poland, Germany)`);
    } finally {
        btn.disabled = false;
        hideLoader();
    }
}

// =========================================
// 4. POSTY
// =========================================

async function fetchPosts() {
    const count = parseInt(document.getElementById('postCount').value) || 3;
    const btn = document.getElementById('fetchPostsBtn');
    btn.disabled = true;
    showLoader();
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${count}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const posts = await response.json();
        
        // Użyj map() do stworzenia HTML dla każdego posta
        const html = posts.map(post => `
            <div class="post-item">
                <h4>${post.title}</h4>
                <p>${post.body}</p>
            </div>
        `).join('');
        
        showResult('postsResult', html);
        
    } catch (error) {
        showError('postsResult', `Nie udało się pobrać postów. ${error.message}`);
    } finally {
        btn.disabled = false;
        hideLoader();
    }
}