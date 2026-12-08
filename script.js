const library = [];

const titleField = document.querySelector("#title");
const authorField = document.querySelector("#author");
const pagesField = document.querySelector("#pages");
const readStatusField = document.querySelector("#status");

const form = document.querySelector("form");

function Book(title, author, pages, readStatus, id) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor.");
    }

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readStatus = readStatus;
    this.id = id;
}

function addBookToLibrary(title, author, pages, readStatus) {
    const id = crypto.randomUUID();

    const book = new Book(title, author, pages, readStatus, id);

    library.push(book);
}

function displayBooks() {
    for (let i = 0; i < library.length; i++) {
        console.log(library[i]);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleField.value;
    const author = authorField.value;
    const pages = pagesField.value;
    const readStatus = readStatusField.value;

    addBookToLibrary(title, author, pages, readStatus);
});