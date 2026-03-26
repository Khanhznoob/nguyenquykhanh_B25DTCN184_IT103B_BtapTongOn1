// let todos = [
//     { id: 1, todoName: "Di hoc", deadLine: "25/3", status: "To do" },
//     { id: 2, todoName: "Choi", deadLine: "25/3", status: "Pending" },
//     { id: 3, todoName: "Lam bai tap", deadLine: "25/3", status: "Done" },
// ]

// localStorage.setItem("todos", JSON.stringify(todos));

let todos = JSON.parse(localStorage.getItem("todos")) || [];


//Chuc nang hien thi du lieu ra giao dien
function renderTodo(todos) {
    let todoListElement = document.getElementById("todoList");
    todoListElement.innerHTML = "";
    todos.forEach(todo => {
        todoListElement.innerHTML += `<tr>
        <td>${todo.id}</td>
        <td>${todo.todoName}</td>
        <td>${todo.deadLine}</td>
        <td>${todo.status}</td>
        <td><button>Sửa</button>
        <button onclick="deleteTodo(${todo.id})">Xóa</button></td>
      </tr>`
    });
};


//Chuc nang them cong viec moi
function addTodo(e) {
    e.preventDefault();
    const todoInputElement = document.getElementById("todoInput");
    const todoDeadlineElement = document.getElementById("todoDeadline");
    const todoStatusElement = document.getElementById("todoStatus");
    const todoInput = todoInputElement.value;
    const todoDeadline = todoDeadlineElement.value;
    const todoStatus = todoStatusElement.value;
    const newTodo = {
        todoName: todoInput,
        deadLine: todoDeadline,
        status: todoStatus,
        id: todos.length !== 0 ? todos[todos.length - 1].id + 1 : 1
    }
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodo(todos);
};
//Chuc nang xoa cong viec
function deleteTodo(todoId) {
    todos = todos.filter(todo => todo.id !== todoId);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodo(todos);
}

//chuc nang tim kiem
function findTodoByName() {
    const findTodoInputElement = document.getElementById("findTodo");
    const findTodo = findTodoInputElement.value;
    const findTodos = todos.filter(todo => todo.todoName.includes(findTodo));
    renderTodo(findTodos);
}

function filterTodoByStatus() {
    const filterTodoElement = document.getElementById("filterTodo");
    const filterStatus = filterTodoElement.value;
    const filterTodos = todos.filter(todo => todo.status === filterStatus);
    renderTodo(filterTodos);

}

//chuc nang sap xep theo ten
function sortTodoByName() { 
    todos.sort((a, b) => a.todoName.localecompare(b.todoName));
    renderTodo(todos);
}
renderTodo(todos);