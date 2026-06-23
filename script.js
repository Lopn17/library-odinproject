let myLibrary = [];

// Book and seed
function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

const book1 = new Book(
  "The Hobbit",
  "J.R.R. Tolkien",
  295,
  true
);

const book2 = new Book(
  "The Greatest One",
  "Howard Hudson",
  105,
  false
);

myLibrary.push(book1,book2);

let bookTitle = document.getElementById('title');   
let bookAuthor = document.getElementById('author');
let bookPage = document.getElementById('page');
let bookRead = document.getElementById('read');
let bookFormButton = document.getElementById('book-form-btn');

// Add book to library function
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

// book form button
bookFormButton.addEventListener("click", () => {
    addBookToLibrary(
        bookTitle.value,
        bookAuthor.value,
        Number(bookPage.value),
        bookRead.checked
    );
    displayBooks();
});

const libraryContainer = document.getElementById('library-container');
const createBookBtn = document.getElementById('create-new-book');
const closeBtn = document.getElementById('close-form-btn');
const formInput = document.getElementById('form-input');

createBookBtn.addEventListener("click", () => {
    formInput.classList.remove('hidden');
});

closeBtn.addEventListener("click", () => {
    formInput.classList.add('hidden');
});

function displayBooks() {
    libraryContainer.innerHTML = '';
    myLibrary.forEach((book, index) => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.innerHTML = `
        <h3>${book.title}</h3>
        <p>By: ${book.author}</p>
        <p>Page: ${book.pages}</p>
        <p>Read: ${book.read ? 'Yes' : 'No'}</p>
        <button class="read-btn">Toggle Read</button>
        <button class="delete-btn">Delete</button>
        `;

        const readBtn = bookCard.querySelector('.read-btn');
        const deleteBtn = bookCard.querySelector('.delete-btn');

        readBtn.addEventListener('click', () => {
            myLibrary[index].read = !myLibrary[index].read;
            displayBooks();
        });

        deleteBtn.addEventListener('click', () => {
            myLibrary.splice(index, 1);
            displayBooks();
        });

        libraryContainer.appendChild(bookCard);
    })
}

displayBooks();

