class Book {
  constructor(title, author, pages, isRead) {
    this._id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
  }

  get id() {
    return this._id;
  }

  toggleRead() {
    this.isRead = !this.isRead;
  }
}

class Library {
  constructor() {
    this.books = [];

    // Cache DOM elements
    this.libraryEl = document.querySelector("#library");
    this.newBookBtn = document.getElementById("newBookBtn");
    this.bookModal = document.getElementById("bookModal");
    this.bookForm = document.getElementById("bookForm");
    this.cancelBtn = document.getElementById("cancelBtn");

    this.bindEvents();
    this.displayBooks();
  }

  bindEvents() {
    this.newBookBtn.addEventListener("click", () => {
      this.bookModal.showModal();
    });

    this.cancelBtn.addEventListener("click", () => {
      this.bookModal.close();
    });

    this.bookForm.addEventListener("submit", (event) => {
      event.preventDefault();
      this.handleFormSubmit();
    });
  }

  handleFormSubmit() {
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const pages = Number(document.getElementById("pages").value);
    const isRead = document.getElementById("isRead").checked;

    this.addBook(title, author, pages, isRead);
    this.bookForm.reset();
    this.bookModal.close();
  }

  addBook(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    this.books.push(newBook);
    this.displayBooks();
  }

  removeBook(bookId) {
    const bookIndex = this.books.findIndex((book) => book.id === bookId);
    if (bookIndex !== -1) {
      this.books.splice(bookIndex, 1);
    }
    this.displayBooks();
  }

  createBookCard(book) {
    const div = document.createElement("div");
    div.classList.add("card");

    const h3 = document.createElement("h3");
    h3.classList.add("card-title");
    h3.textContent = book.title;

    const pAuthor = document.createElement("p");
    pAuthor.classList.add("card-author");
    pAuthor.textContent = `by ${book.author}`;

    const pPages = document.createElement("p");
    pPages.classList.add("card-pages");
    pPages.textContent = `${book.pages} pages`;

    const pRead = document.createElement("p");
    pRead.classList.add("card-status", book.isRead ? "read" : "not-read");
    pRead.textContent = book.isRead ? "Read" : "Not Read";

    const divBtns = document.createElement("div");
    divBtns.classList.add("card-buttons");

    const toggleBtn = document.createElement("button");
    toggleBtn.classList.add("toggle-read-btn");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.addEventListener("click", () => {
      book.toggleRead();
      this.displayBooks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("remove-btn");
    deleteBtn.textContent = "Remove";
    deleteBtn.dataset.id = book.id;
    deleteBtn.addEventListener("click", () => {
      this.removeBook(book.id);
    });

    divBtns.append(toggleBtn, deleteBtn);
    div.append(h3, pAuthor, pPages, pRead, divBtns);

    return div;
  }

  displayBooks() {
    this.libraryEl.innerHTML = "";
    for (const book of this.books) {
      const card = this.createBookCard(book);
      this.libraryEl.append(card);
    }
  }
}

// Initialize the app
const myLibrary = new Library();