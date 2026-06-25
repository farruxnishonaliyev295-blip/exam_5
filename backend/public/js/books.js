let booksState = { page: 1, limit: 8, search: '', sort: 'title:asc' };

async function initBooksPage() {
  layout('books', 'Catalog', 'Search the library, check availability, and borrow active copies.');
  const root = el('[data-page-root]');
  root.innerHTML = `
    <section class="panel">
      <form id="books-toolbar" class="toolbar">
        <label>Search by title <input name="search" placeholder="Clean code"></label>
        <label>Sort
          <select name="sort">
            <option value="title:asc">Title A-Z</option>
            <option value="title:desc">Title Z-A</option>
            <option value="author:asc">Author A-Z</option>
            <option value="publishedYear:desc">Newest</option>
            <option value="availableCopies:desc">Most available</option>
          </select>
        </label>
        <label>Limit
          <select name="limit">
            <option>8</option>
            <option>12</option>
            <option>20</option>
          </select>
        </label>
        <button type="submit">Apply</button>
      </form>
      <div id="message" class="message hidden"></div>
    </section>
    <section id="books-grid" class="grid"></section>
    <section class="panel actions">
      <button id="prev-page" class="ghost" type="button">Previous</button>
      <span id="page-state" class="muted"></span>
      <button id="next-page" class="ghost" type="button">Next</button>
    </section>
  `;

  el('#books-toolbar').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = formDataObject(event.currentTarget);
    booksState = { ...booksState, ...data, page: 1 };
    loadBooks();
  });
  el('#prev-page').addEventListener('click', () => {
    booksState.page = Math.max(booksState.page - 1, 1);
    loadBooks();
  });
  el('#next-page').addEventListener('click', () => {
    booksState.page += 1;
    loadBooks();
  });

  await loadBooks();
}

async function loadBooks() {
  setMessage('#message', 'Loading books...');
  const params = new URLSearchParams(booksState);
  try {
    const data = await api(`/books?${params.toString()}`);
    const user = currentUser();
    const grid = el('#books-grid');
    grid.innerHTML = data.items.length
      ? data.items.map((book) => bookCard(book, user)).join('')
      : '<div class="panel">No books match this search.</div>';
    el('#page-state').textContent = `Page ${data.page} of ${data.totalPages} (${data.total} books)`;
    el('#prev-page').disabled = data.page <= 1;
    el('#next-page').disabled = data.page >= data.totalPages;
    setMessage('#message', '');
    grid.querySelectorAll('[data-borrow]').forEach((button) => {
      button.addEventListener('click', () => borrowBook(button.dataset.borrow));
    });
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

function bookCard(book, user) {
  const canBorrow = user?.role === 'MEMBER' && book.availableCopies > 0;
  return `
    <article class="book-card">
      <div class="cover">${coverHtml(book)}</div>
      <div class="book-body">
        <span class="badge ${book.availableCopies ? '' : 'danger'}">${book.availableCopies} available</span>
        <h2>${book.title}</h2>
        <div class="muted">${book.author} · ${book.publishedYear}</div>
        <div class="muted">ISBN ${book.isbn}</div>
        ${
          user?.role === 'MEMBER'
            ? `<button type="button" data-borrow="${book.id}" ${canBorrow ? '' : 'disabled'}>Borrow book</button>`
            : user
              ? ''
              : '<a class="button secondary" href="/pages/login">Log in to borrow</a>'
        }
      </div>
    </article>
  `;
}

async function borrowBook(bookId) {
  setMessage('#message', 'Borrowing book...');
  try {
    await api('/borrows', {
      method: 'POST',
      body: JSON.stringify({ bookId: Number(bookId) }),
    });
    setMessage('#message', 'Book borrowed.', 'success');
    await loadBooks();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function initMyBooksPage() {
  requireAuth('MEMBER');
  layout('my-books', 'My books', 'Track active and returned borrow records.');
  const root = el('[data-page-root]');
  root.innerHTML = `
    <div id="message" class="message hidden"></div>
    <section class="panel table-wrap">
      <table>
        <thead>
          <tr><th>Book</th><th>Borrowed</th><th>Returned</th><th>Action</th></tr>
        </thead>
        <tbody id="my-borrows"></tbody>
      </table>
    </section>
  `;
  await loadMyBorrows();
}

async function loadMyBorrows() {
  setMessage('#message', 'Loading borrow records...');
  try {
    const rows = await api('/borrows/me');
    el('#my-borrows').innerHTML = rows.length
      ? rows.map((borrow) => `
        <tr>
          <td>${borrow.book?.title || borrow.bookId}</td>
          <td>${fmtDate(borrow.borrowedAt)}</td>
          <td>${borrow.returnedAt ? fmtDate(borrow.returnedAt) : '<span class="badge warn">Active</span>'}</td>
          <td>${borrow.returnedAt ? '-' : `<button type="button" data-return="${borrow.id}">Return</button>`}</td>
        </tr>
      `).join('')
      : '<tr><td colspan="4">No borrow records yet.</td></tr>';
    el('#my-borrows').querySelectorAll('[data-return]').forEach((button) => {
      button.addEventListener('click', () => returnBook(button.dataset.return));
    });
    setMessage('#message', '');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function returnBook(borrowId) {
  setMessage('#message', 'Returning book...');
  try {
    await api(`/borrows/${borrowId}/return`, { method: 'PATCH' });
    setMessage('#message', 'Book returned.', 'success');
    await loadMyBorrows();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
