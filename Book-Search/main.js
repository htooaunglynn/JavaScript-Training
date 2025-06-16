// Namespace setup
var NX = NX || {};
NXBOOK = NXBOOK || {};
NXBOOK.DOM = {};
NXBOOK.DATA = {};

NX.log = function (data1, data2) {
    if (data1 !== undefined) console.log(data1);
    if (data2 !== undefined) console.log(data2);
};

NX.uniqueID = function () {
    return 'xxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0,
            v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

// DOM: Handle Search
NXBOOK.DOM.searchBooks = function () {
    const query = document.getElementById("bookQuery").value.trim();
    const status = document.getElementById("statusMessage");
    const results = document.getElementById("bookResults");

    if (!query) {
        status.innerHTML = `<p class="error">Please enter a search term.</p>`;
        results.innerHTML = '';
        return;
    }

    status.innerHTML = `<p class="loading">Searching for books...</p>`;
    results.innerHTML = '';

    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            NX.log("API result:", data);

            if (data.docs.length === 0) {
                status.innerHTML = `<p class="error">No books found for "${query}"</p>`;
                return;
            }

            status.innerHTML = `<p class="success">Found ${data.docs.length} results</p>`;
            NXBOOK.DOM.displayResults(data.docs.slice(0, 10)); // Show only top 10
        })
        .catch(err => {
            NX.log("Error:", err);
            status.innerHTML = `<p class="error">Something went wrong. Please try again.</p>`;
        });
};

// DOM: Render book results
NXBOOK.DOM.displayResults = function (books) {
    const container = document.getElementById("bookResults");
    container.innerHTML = '';

    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book';
        div.innerHTML = `
            <div class="book-title">${book.title}</div>
            <div>Author: ${book.author_name ? book.author_name.join(', ') : 'Unknown'}</div>
            <div>First published: ${book.first_publish_year || 'N/A'}</div>
            <div>ID: ${NX.uniqueID()}</div>
        `;
        container.appendChild(div);
    });
};