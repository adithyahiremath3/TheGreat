function getTodos() { return JSON.parse(localStorage.getItem('todos') || '[]'); }
function saveTodos(t) { localStorage.setItem('todos', JSON.stringify(t)); }

document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('todo-add');
  if (!addBtn) return;

  addBtn.addEventListener('click', () => {
    const task = document.getElementById('todo-task').value.trim();
    const expected = document.getElementById('todo-expected').value;
    const start = document.getElementById('todo-start').value;
    const end = document.getElementById('todo-end').value;

    if (!task) {
      alert('✨ Please enter a task name');
      return;
    }

    const todos = getTodos();
    todos.push({
      id: Date.now(),
      task,
      expected: expected || null,
      start: start || null,
      end: end || null,
      done: false,
      completedOn: null
    });
    saveTodos(todos);

    // Clear inputs
    document.getElementById('todo-task').value = '';
    document.getElementById('todo-expected').value = '';
    document.getElementById('todo-start').value = '';
    document.getElementById('todo-end').value = '';

    renderTodos();
  });
});

function renderTodos() {
  const list = document.getElementById('todo-list');
  if (!list) return;
  const todos = getTodos();

  if (todos.length === 0) {
    list.innerHTML = '<p class="empty-msg">✨ No tasks yet. Add one above! ✨</p>';
    return;
  }

  list.innerHTML = todos.map(t => `
    <li class="${t.done ? 'done' : ''}">
      <div class="task-details">
        <strong class="task-name">${t.done ? '✅' : '🌸'} ${t.task}</strong>
        <div class="task-dates">
          ${t.expected ? `<span>🎯 <em>Expected:</em> ${formatDate(t.expected)}</span>` : ''}
          ${t.start    ? `<span>🌅 <em>Start:</em> ${formatDate(t.start)}</span>` : ''}
          ${t.end      ? `<span>🌙 <em>End:</em> ${formatDate(t.end)}</span>` : ''}
          ${t.completedOn ? `<span class="completed-badge">✨ <em>Completed:</em> ${formatDate(t.completedOn)}</span>` : ''}
        </div>
      </div>
      <div class="task-actions">
        ${t.done 
          ? `<button class="undo-btn" onclick="uncheckTodo(${t.id})">↺ Undo</button>` 
          : `<button class="complete-btn" onclick="completeTodo(${t.id})">✓ Done</button>`
        }
        <button class="delete-btn" onclick="deleteTodo(${t.id})">🗑 Delete</button>
      </div>
    </li>
  `).join('');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function completeTodo(id) {
  const todos = getTodos().map(t =>
    t.id === id ? { ...t, done: true, completedOn: new Date().toISOString().split('T')[0] } : t
  );
  saveTodos(todos);
  renderTodos();
}

function uncheckTodo(id) {
  const todos = getTodos().map(t =>
    t.id === id ? { ...t, done: false, completedOn: null } : t
  );
  saveTodos(todos);
  renderTodos();
}

function deleteTodo(id) {
  saveTodos(getTodos().filter(t => t.id !== id));
  renderTodos();
}