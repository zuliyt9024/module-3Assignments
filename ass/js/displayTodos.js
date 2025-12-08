// js/displayTodos.js
export function displayTodos(data) {
  const container = document.getElementById("todos-container");
  container.innerHTML = ""; // clear previous

  data.forEach((todo) => {
    const card = document.createElement("div");
    card.className = "todo-card";

    card.innerHTML = `
      <h3>${todo.title}</h3>
      <p>Status: <span class="${todo.completed ? "done" : "pending"}">
        ${todo.completed ? "Completed" : "Pending"}
      </span></p>
      <small>Todo ID: ${todo.id}</small>
    `;

    container.appendChild(card);
  });
}
