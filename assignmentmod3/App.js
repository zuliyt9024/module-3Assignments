
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const booksColRef = collection(db, "books");

const bookForm = document.getElementById("book-form");
const booksContainer = document.getElementById("books-container");
const emptyState = document.getElementById("empty-state");
const bookCountBadge = document.getElementById("book-count");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalAuthor = document.getElementById("modal-author");
const modalPrice = document.getElementById("modal-price");
const modalId = document.getElementById("modal-id");


function renderBooks(books) {
  booksContainer.innerHTML = "";

  if (!books.length) {
    emptyState.style.display = "block";
    bookCountBadge.textContent = "0 books";
    return;
  }

  emptyState.style.display = "none";
  bookCountBadge.textContent = `${books.length} book${books.length > 1 ? "s" : ""}`;

  books.forEach(book => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = book.coverImageURL || "https://via.placeholder.com/300x180?text=No+Image";
    img.alt = book.title;

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = book.title;

    const author = document.createElement("div");
    author.className = "card-author";
    author.textContent = `by ${book.author}`;

    const price = document.createElement("div");
    price.className = "card-price";
    price.textContent = `₹${book.price}`;

   
    const actions = document.createElement("div");
    actions.className = "card-actions";

    const btnUpdate = document.createElement("button");
    btnUpdate.className = "btn btn-update";
    btnUpdate.textContent = "Update Author";
    btnUpdate.addEventListener("click", () => handleUpdateAuthor(book));

    const btnDelete = document.createElement("button");
    btnDelete.className = "btn btn-delete";
    btnDelete.textContent = "Delete";
    btnDelete.addEventListener("click", () => handleDeleteBook(book));

    const btnView = document.createElement("button");
    btnView.className = "btn btn-view";
    btnView.textContent = "View Details";
    btnView.addEventListener("click", () => openModal(book));

    actions.append(btnUpdate, btnDelete, btnView);

    card.append(img, title, author, price, actions);
    booksContainer.appendChild(card);
  });
}
-
onSnapshot(booksColRef, (snapshot) => {
  const books = snapshot.docs.map(docSnap => ({
    id: docSnap.id,
    ...docSnap.data()
  }));
  renderBooks(books);
});

bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const coverImageURL = document.getElementById("imageUrl").value.trim();

  if (!title || !author || isNaN(price) || !coverImageURL) {
    alert("Please fill all fields correctly.");
    return;
  }

  try {
    await addDoc(booksColRef, {
      title,
      author,
      price,
      coverImageURL,
      createdAt: serverTimestamp()
    });

    bookForm.reset();
  } catch (err) {
    console.error("Error adding book:", err);
    alert("Failed to add book. Check console for details.");
  }
});

async function handleUpdateAuthor(book) {
  const newAuthor = window.prompt("Enter new author name:", book.author);
  if (newAuthor === null) return; // cancelled
  const trimmed = newAuthor.trim();
  if (!trimmed) {
    alert("Author name cannot be empty.");
    return;
  }

  try {
    const bookRef = doc(db, "books", book.id);
    await updateDoc(bookRef, { author: trimmed });
  } catch (err) {
    console.error("Error updating author:", err);
    alert("Failed to update author.");
  }
}

async function handleDeleteBook(book) {
  const ok = window.confirm(`Delete "${book.title}"?`);
  if (!ok) return;

  try {
    const bookRef = doc(db, "books", book.id);
    await deleteDoc(bookRef);
  } catch (err) {
    console.error("Error deleting book:", err);
    alert("Failed to delete book.");
  }
}

function openModal(book) {
  modalImage.src = book.coverImageURL || "https://via.placeholder.com/300x180?text=No+Image";
  modalTitle.textContent = book.title;
  modalAuthor.textContent = `Author: ${book.author}`;
  modalPrice.textContent = `Price: ₹${book.price}`;
  modalId.textContent = `Firestore ID: ${book.id}`;
  modalBackdrop.style.display = "flex";
}

modalClose.addEventListener("click", () => {
  modalBackdrop.style.display = "none";
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    modalBackdrop.style.display = "none";
  }
});

