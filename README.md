# odin-library

A small browser app for keeping track of your books, built with plain HTML, CSS and JavaScript as a library project for [The Odin Project](https://www.theodinproject.com/).

## Features

- Add a book with its title, author, page count and read status
- View your books in a table
- Switch a book between “Read” and “Not read”
- Delete a book from the table
- Required-field validation and a button to clear the form

## Getting started

There are no dependencies and no build step.

```bash
git clone git@github.com:aeochoa99/odin-library.git
cd odin-library
```

Then open `index.html` in a modern browser.

## Usage

1. Fill in every field in the “Add a new book” form.
2. Click **Add book**.
3. Click the status button in a row to change it, or **Delete from library** to remove the row.

## How it works

Each book is created by the `Book` constructor, given a unique ID with `crypto.randomUUID()` and stored in the `library` array. A table row is then added for it. A single event listener on the table body handles the status and delete buttons.

## Note

- Books are not saved, so reloading the page clears the library.

## Credits
[The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library)

The CSS reset is based on [Josh Comeau’s custom CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/).