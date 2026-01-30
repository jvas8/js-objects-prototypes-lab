const library = {
    name: 'City Library',
    books: [],
    addBook(title, author, isbn) {
        this.books.push({ title, author, isbn });
    },
    findBooksByTitle(title) {
        return this.books.filter(book => book.title === title);
    },
    listAllBooks() {
        this.books.forEach(book => {
            console.log(book.title);
        });
    },
    findBooksByAuthor(author) {
        return this.books.filter(book => book.author === author);
    }
};

const universityLibrary = Object.create(library);
universityLibrary.courses = [];

universityLibrary.addCourseBook = function(courseName, title, author, isbn) {
    this.addBook(title, author, isbn);
    this.courses.push({ courseName, title, author, isbn });
};

library.addBook('JavaScript: The Good Parts', 'Douglas Crockford', '978-0596517748');
library.addBook('Eloquent JavaScript', 'Marijn Haverbeke', '978-1593279509');
library.addBook('You Don’t Know JS', 'Kyle Simpson', '978-1491904244');

console.log('All books in library:');
library.listAllBooks();

console.log('Find book by title:');
console.log(library.findBooksByTitle('Eloquent JavaScript'));

universityLibrary.addCourseBook('CS101', 'Introduction to Algorithms', 'Cormen', '978-0262033848');
universityLibrary.addCourseBook('CS102', 'Data Structures', 'Weiss', '978-0132847377');

console.log('All books in university library:');
universityLibrary.listAllBooks(); 

console.log('All courses in university library:');
console.log(universityLibrary.courses);

console.log('Books by Douglas Crockford:');
console.log(library.findBooksByAuthor('Douglas Crockford'));
