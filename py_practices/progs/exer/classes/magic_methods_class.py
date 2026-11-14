class Book:
    def __init__(self, title, author, num_pages):
        self.title = title
        self.author = author
        self.num_pages = num_pages
    
    def __str__(self):
        return f"'{self.title}' {self.author}"
    
    def __eq__(self, other):
        return self.title == other.title and self.author == other.author
    
    def __lt__(self, other):
        return self.num_pages < other.num_pages
    
    def __gt__(self, other):
        return self.num_pages > other.num_pages
    
    def __add__(self, other):
        return self.num_pages + other.num_pages
    
    def __contains__(self, keyword):
        return keyword in self.title or keyword in self.author
    
    def __getitem__(self, key):
        if key == "title":
            return self.title
        elif key == "author":
            return self.author
        elif key == "num_pages":
                return self.num_pages


book_1 = Book("The Hobbit", "J.R.R. Tolkien", 310)
book_2 = Book("Harry Potter and The Philosopher's Stone", "J.K. Rowling", 223)

print()
print(book_1 == book_2)
print(book_1 > book_2, book_1 < book_2)
print(book_1 + book_2)
print()
print("Hobbit" in book_1)
print("Labubu" in book_2)
print()
print(book_1["title"],":", book_1["author"])
print(book_2["title"],":", book_2["num_pages"])