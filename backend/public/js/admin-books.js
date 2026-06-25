let editingBookId = null;

async function initAdminBooksPage() {
  requireAuth('ADMIN');
  layout('admin-books', 'Admin books', 'Create, update, delete, and upload covers for catalog books.');
  el('[data-page-root]').innerHTML = `
    <section class="split">
      <form id="book-form" class="panel form-grid">
        <h2 id="book-form-title">Create book</h2>
        <div id="message" class="message hidden"></div>
        <label>Title <input name="title" required></label>
        <label>Author <input name="author" required></label>
        <label>ISBN <input name="isbn" required></label>
        <label>Published year <input name="publishedYear" type="number" required min="0"></label>
        <label>Available copies <input name="availableCopies" type="number" required min="0"></label>
        <div class="actions">
          <button type="submit">Save book</button>
          <button type="button" class="ghost" id="reset-form">Reset</button>
        </div>
      </form>
      <section class="panel">
        <h2>Cover upload</h2>
        <p class="muted">Select a book from the table, then upload png, jpg, jpeg, or webp.</p>
        <form id="cover-form" class="form-grid">
          <label>Book ID <input name="bookId" id="cover-book-id" required readonly></label>
          <label>Cover image <input name="cover" type="file" accept="image/png,image/jpeg,image/webp" required></label>
          <button type="submit">Upload cover</button>
        </form>
      </section>
    </section>
    <section class="panel">
      <form id="books-search" class="toolbar">
        <label>Search <input name="search" placeholder="title"></label>
        <label>Sort
          <select name="sort">
            <option value="title:asc">Title A-Z</option>
            <option value="publishedYear:desc">Newest</option>
            <option value="availableCopies:desc">Most available</option>
          </select>
        </label>
        <label>Limit <select name="limit"><option>20</option><option>50</option></select></label>
        <button type="submit">Apply</button>
      </form>
    </section>
    <section class="panel table-wrap">
      <table>
        <thead>
          <tr><th>ID</th><th>Book</th><th>ISBN</th><th>Copies</th><th>Cover</th><th>Actions</th></tr>
        </thead>
        <tbody id="books-table"></tbody>
      </table>
    </section>
  `;

  el('#book-form').addEventListener('submit', saveBook);
  el('#reset-form').addEventListener('click', resetBookForm);
  el('#cover-form').addEventListener('submit', uploadCover);
  el('#books-search').addEventListener('submit', (event) => {
    event.preventDefault();
    loadAdminBooks(new URLSearchParams({ ...formDataObject(event.currentTarget), page: 1 }));
  });
  await loadAdminBooks();
}

async function loadAdminBooks(params = new URLSearchParams({ page: 1, limit: 20 })) {
  setMessage('#message', 'Loading books...');
  try {
    const data = await api(`/books?${params.toString()}`);
    el('#books-table').innerHTML = data.items.length
      ? data.items.map((book) => `
        <tr>
          <td>${book.id}</td>
          <td><strong>${book.title}</strong><br><span class="muted">${book.author} · ${book.publishedYear}</span></td>
          <td>${book.isbn}</td>
          <td>${book.availableCopies}</td>
          <td>${book.coverImage ? `<a href="${book.coverImage}" target="_blank">View</a>` : '-'}</td>
          <td class="actions">
            <button type="button" data-edit='${JSON.stringify(book)}'>Edit</button>
            <button type="button" class="secondary" data-cover="${book.id}">Cover</button>
            <button type="button" class="danger" data-delete="${book.id}">Delete</button>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="6">No books found.</td></tr>';
    el('#books-table').querySelectorAll('[data-edit]').forEach((button) => {
      button.addEventListener('click', () => editBook(JSON.parse(button.dataset.edit)));
    });
    el('#books-table').querySelectorAll('[data-cover]').forEach((button) => {
      button.addEventListener('click', () => {
        el('#cover-book-id').value = button.dataset.cover;
      });
    });
    el('#books-table').querySelectorAll('[data-delete]').forEach((button) => {
      button.addEventListener('click', () => deleteBook(button.dataset.delete));
    });
    setMessage('#message', '');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function saveBook(event) {
  event.preventDefault();
  const data = formDataObject(event.currentTarget);
  data.publishedYear = Number(data.publishedYear);
  data.availableCopies = Number(data.availableCopies);
  try {
    await api(editingBookId ? `/books/${editingBookId}` : '/books', {
      method: editingBookId ? 'PATCH' : 'POST',
      body: JSON.stringify(data),
    });
    setMessage('#message', editingBookId ? 'Book updated.' : 'Book created.', 'success');
    resetBookForm();
    await loadAdminBooks();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

function editBook(book) {
  editingBookId = book.id;
  el('#book-form-title').textContent = `Edit book #${book.id}`;
  for (const field of ['title', 'author', 'isbn', 'publishedYear', 'availableCopies']) {
    el(`#book-form [name="${field}"]`).value = book[field];
  }
  el('#cover-book-id').value = book.id;
  scrollTo({ top: 0, behavior: 'smooth' });
}

function resetBookForm() {
  editingBookId = null;
  el('#book-form-title').textContent = 'Create book';
  el('#book-form').reset();
}

async function uploadCover(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const bookId = formData.get('bookId');
  try {
    await api(`/books/${bookId}/cover`, { method: 'POST', body: formData });
    setMessage('#message', 'Cover uploaded.', 'success');
    event.currentTarget.reset();
    await loadAdminBooks();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function deleteBook(id) {
  if (!confirm('Delete this book? Active borrows will block deletion.')) return;
  try {
    await api(`/books/${id}`, { method: 'DELETE' });
    await loadAdminBooks();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
