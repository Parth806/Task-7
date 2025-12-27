// app.js

// ---------- DOM references ----------
const bookGrid = document.getElementById("bookGrid");
const emptyState = document.getElementById("emptyState");
const loadBtn = document.getElementById("loadBtn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const bookForm = document.getElementById("bookForm");

// form fields
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const priceInput = document.getElementById("price");
const ratingInput = document.getElementById("rating");
const categoryInput = document.getElementById("category");
const coverInput = document.getElementById("cover");

// ---------- Data ----------
let books = [];

// some demo books WITH COVER IMAGES 🎨
const demoBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: 499,
    rating: 4.8,
    category: "Self-help",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 299,
    rating: 4.6,
    category: "Fiction",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 399,
    rating: 4.4,
    category: "Finance",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt, David Thomas",
    price: 899,
    rating: 4.7,
    category: "Technology",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/518FqJvR9aL.jpg",
  },
  {
    title: "Ikigai",
    author: "Héctor García, Francesc Miralles",
    price: 350,
    rating: 4.5,
    category: "Motivation",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/81l3rZK4lnL.jpg",
  },
  {
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    price: 320,
    rating: 4.6,
    category: "Biography",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/71KKZlVjbwL.jpg",
  },
   
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: 599,
    rating: 4.7,
    category: "History",
    cover: "https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL.jpg",
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    price: 450,
    rating: 4.9,
    category: "Fantasy",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81YOuOGFCJL.jpg",
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 380,
    rating: 4.8,
    category: "Classic",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81aY1lxk+9L.jpg",
  },
  {
    title: "1984",
    author: "George Orwell",
    price: 340,
    rating: 4.7,
    category: "Dystopian",
    cover: "https://images-na.ssl-images-amazon.com/images/I/71kxa1-0mfL.jpg",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 420,
    rating: 4.6,
    category: "Finance",
    cover: "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    price: 520,
    rating: 4.5,
    category: "Productivity",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81JJ7fyyKyS.jpg",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 999,
    rating: 4.8,
    category: "Technology",
    cover: "https://images-na.ssl-images-amazon.com/images/I/41SH-SvWPxL.jpg",
  },
  {
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    price: 360,
    rating: 4.3,
    category: "Self-help",
    cover: "https://images-na.ssl-images-amazon.com/images/I/71QKQ9mwV7L.jpg",
  },
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    price: 390,
    rating: 4.4,
    category: "Spirituality",
    cover: "https://images-na.ssl-images-amazon.com/images/I/71sBtM3Yi5L.jpg",
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 310,
    rating: 4.4,
    category: "Personal Development",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
  },
];


// ---------- Helpers ----------
function getFallbackCover(title = "Book") {
  // simple placeholder if user doesn't provide URL
  const text = encodeURIComponent(title);
  return `https://via.placeholder.com/400x550/0f172a/ffffff?text=${text}`;
}

function formatCurrency(value) {
  const num = Number(value) || 0;
  return "₹" + num.toLocaleString("en-IN");
}

// ---------- Rendering ----------
function createBookCard(book, index) {
  const coverUrl = book.cover && book.cover.trim()
    ? book.cover.trim()
    : getFallbackCover(book.title);

  return `
    <div class="col">
      <div class="card h-100 shadow-sm book-card">
        <img 
          src="${coverUrl}" 
          class="card-img-top book-cover" 
          alt="${book.title} cover"
          loading="lazy"
        />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title mb-1">${book.title}</h5>
          <p class="card-subtitle text-muted mb-2">
            by ${book.author}
          </p>
          <p class="small text-secondary mb-2">
            ${book.category || "Uncategorized"}
          </p>

          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="fw-semibold text-success">
              ${formatCurrency(book.price)}
            </span>
            <span class="badge bg-warning text-dark">
              ⭐ ${Number(book.rating).toFixed(1)}
            </span>
          </div>

          <button 
            class="btn btn-sm btn-outline-danger mt-auto"
            data-index="${index}"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderBooks(list) {
  if (!list.length) {
    emptyState.classList.remove("d-none");
    bookGrid.innerHTML = "";
    return;
  }

  emptyState.classList.add("d-none");
  bookGrid.innerHTML = list
    .map((book, index) => createBookCard(book, index))
    .join("");
}

// ---------- Filtering + Sorting ----------
function getFilteredSortedBooks() {
  const query = searchInput.value.toLowerCase().trim();
  const sortBy = sortSelect.value;

  let filtered = books.filter((book) => {
    const t = book.title.toLowerCase();
    const a = book.author.toLowerCase();
    return t.includes(query) || a.includes(query);
  });

  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating-asc") {
    filtered.sort((a, b) => a.rating - b.rating);
  } else if (sortBy === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function refreshView() {
  renderBooks(getFilteredSortedBooks());
}

// ---------- Events ----------

// load demo books (with images)
loadBtn.addEventListener("click", () => {
  books = [...demoBooks];
  refreshView();
});

// add new book
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newBook = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    price: parseFloat(priceInput.value) || 0,
    rating: parseFloat(ratingInput.value) || 0,
    category: categoryInput.value.trim(),
    cover: coverInput.value.trim(),
  };

  books.push(newBook);
  bookForm.reset();
  refreshView();
});

// search
searchInput.addEventListener("input", refreshView);

// sort
sortSelect.addEventListener("change", refreshView);

// remove on card button click (event delegation)
bookGrid.addEventListener("click", (e) => {
  if (!e.target.matches("button[data-index]")) return;
  const index = Number(e.target.getAttribute("data-index"));
  books.splice(index, 1);
  refreshView();
});

// initial state
document.addEventListener("DOMContentLoaded", () => {
  refreshView(); // show empty state
});
