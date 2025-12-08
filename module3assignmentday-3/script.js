

import { initializeApp } from"https://book-app-adec3-default-rtdb.asia-southeast1.firebasedatabase.app/";
import { 
    getFirestore, collection, addDoc, deleteDoc, updateDoc, doc, onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_BUCKET",
    messagingSenderId: "ID",
    appId: "APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const booksRef = collection(db, "books");

const booksContainer = document.getElementById("booksContainer");

onSnapshot(booksRef, (snapshot) => {
    booksContainer.innerHTML = "";
    snapshot.forEach((docSnap) => {
        renderBook({ id: docSnap.id, ...docSnap.data() });
    });
});

function renderBook(book) {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
        <img src="${book.coverImageURL}">
        <h3>${book.title}</h3>
        <p><b>${book.author}</b></p>
        <p>Price: $${book.price}</p>

        <button onclick="updateAuthor('${book.id}', '${book.author}')">Update Author</button>
        <button onclick="deleteBook('${book.id}')">Delete</button>
        <button onclick="viewDetails('${book.title}','${book.author}', '${book.price}', '${book.coverImageURL}')">View Details</button>
    `;

    booksContainer.appendChild(div);
}

document.getElementById("addBookForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const newBook = {
        title: "Atomic Habits",
        author: "James Clear",
        price: 99,
        coverImageURL: "https://example.com/atomic.jpg"
    };

    await addDoc(booksRef, newBook);

    e.target.reset();
});

window.updateAuthor = async function(id, oldAuthor) {
    const newAuthor = prompt("Enter new author name:", oldAuthor);
    if (!newAuthor) return;

    await updateDoc(doc(db, "books", id), { author: newAuthor });
};

window.deleteBook = async function(id) {
    await deleteDoc(doc(db, "books", id));
};

window.viewDetails = function(title, author, price, image) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalAuthor").innerText = "Author: " + author;
    document.getElementById("modalPrice").innerText = "Price: $" + price;
    document.getElementById("modalImage").src = image;

    document.getElementById("modal").classList.remove("hidden");
};

document.getElementById("closeModal").onclick = () => {
    document.getElementById("modal").classList.add("hidden");
};

