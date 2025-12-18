// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isAvailable = true;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this._books = [];
    this._checkedOut = [];
  }

  getBooks() {
    return this._books;
  }

  getCheckedOut() {
    return this._checkedOut;
  }

  addBook(book) {
    this._books.push(book);
  }

  checkoutBook(title) {
    for (let i = 0; i < this._books.length; i++) {
      if (this._books[i].title === title) {
        const book = this._books.splice(i, 1)[0];
        book.isAvailable = false;
        this._checkedOut.push(book);
        return true;
      }
    }
    return false;
  }

  returnBook(title) {
    for (let i = 0; i < this._checkedOut.length; i++) {
      if (this._checkedOut[i].title === title) {
        const book = this._checkedOut.splice(i, 1)[0];
        book.isAvailable = true;
        this._books.push(book);
        return true;
      }
    }
    return false;
  }
}

module.exports = { Book, Library };
