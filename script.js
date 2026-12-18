const myLibrary = [];
const libraryEl = document.querySelector('#library');
const dialog = document.querySelector('#book-dialog');
const form = document.querySelector('#book-form');

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  myLibrary.push(new Book(title, author, pages, read));
  render();
}

function render() {
  libraryEl.replaceChildren();
  for (const book of myLibrary) {
    const card = document.createElement('article');
    card.className = 'book-card';
    card.dataset.id = book.id;

    const title = document.createElement('h2');
    title.textContent = book.title;

    const author = document.createElement('p');
    author.textContent = `by ${book.author}`;

    const pages = document.createElement('p');
    pages.textContent = `${book.pages} pages`;

    const status = document.createElement('p');
    status.textContent = book.read ? 'Read' : 'Not read';

    const actions = document.createElement('div');

    const toggleBtn = document.createElement('button');
    toggleBtn.dataset.action = 'toggle';
    toggleBtn.textContent = book.read ? 'Mark unread' : 'Mark read';

    const removeBtn = document.createElement('button');
    removeBtn.dataset.action = 'remove';
    removeBtn.textContent = 'Remove';

    actions.append(toggleBtn, removeBtn);
    card.append(title, author, pages, status, actions);
    libraryEl.append(card);
  }
}

// --- events ---

libraryEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const card = btn.closest('.book-card');
  const book = myLibrary.find(b => b.id === card.dataset.id);
  if (!book) return;

  if (btn.dataset.action === 'remove') {
    myLibrary.splice(myLibrary.indexOf(book), 1);
  } else {
    book.toggleRead();
  }
  render();
});

document.querySelector('#new-book-btn')
  .addEventListener('click', () => dialog.showModal());

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  addBookToLibrary(
    data.get('title'),
    data.get('author'),
    Number(data.get('pages')),
    data.get('read') === 'on'
  );
  form.reset();
  dialog.close();
});

document.querySelector('#cancel-btn')
  .addEventListener('click', () => { form.reset(); dialog.close(); });

// seed
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, true);
addBookToLibrary('1984', 'George Orwell', 328, false);