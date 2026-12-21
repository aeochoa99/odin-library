const library = [];

const titleField = document.querySelector("#title");
const authorField = document.querySelector("#author");
const pagesField = document.querySelector("#pages");
const readStatusField = document.querySelector("#status");

const form = document.querySelector("form");

const tableBody = document.querySelector("tbody");

let libraryIndex = 0;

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

function displayBooks(index) {
    const newRow = document.createElement("tr");
    newRow.setAttribute("data-id", `${library[index].id}`);
    tableBody.append(newRow);

    const title = document.createElement("td");
    title.textContent = library[index].title;
    newRow.append(title);

    const author = document.createElement("td");
    author.textContent = library[index].author;
    newRow.append(author);

    const pages = document.createElement("td");
    pages.textContent = library[index].pages;
    newRow.append(pages);

    const readStatus = document.createElement("td");
    newRow.append(readStatus);

    const toggleStatus = document.createElement("button");
    toggleStatus.id = "toggle-status";
    if (library[index].readStatus === "Not read") {
        toggleStatus.textContent = "Not read";
    } else {
        toggleStatus.textContent = "Read";
    }
    readStatus.append(toggleStatus);

    const deleteFromLibrary = document.createElement("td");
    newRow.append(deleteFromLibrary);

    const deleteButton = document.createElement("button");
    deleteButton.id = "delete";
    deleteButton.textContent = "Delete from library";
    deleteFromLibrary.append(deleteButton);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleField.value;
    const author = authorField.value;
    const pages = pagesField.value;
    const readStatus = readStatusField.options[readStatusField.selectedIndex].text;

    addBookToLibrary(title, author, pages, readStatus);
    displayBooks(libraryIndex);
    libraryIndex++;
});

tableBody.addEventListener("click", (event) => {
    if (event.target.matches("#delete")) {
        const row = event.target.closest("[data-id]");
        for (let i = 0; i < library.length; i++) {
            if (library[i].id === row.dataset.id) {
                row.remove();
            }
        }
    } else if (event.target.matches("#toggle-status")) {
        const readStatus = event.target.closest("#toggle-status");
        if (readStatus.textContent === "Not read") {
            readStatus.textContent = "Read";
        } else {
            readStatus.textContent = "Not read";
        }
    }
});