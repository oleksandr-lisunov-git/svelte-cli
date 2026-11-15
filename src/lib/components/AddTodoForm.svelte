<script>
  let newTodo = $state('');
  let error = $state<string | null>(null);

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    if (!newTodo.trim()) {
      error = 'Please enter a todo description';
      return;
    }

    // Emit the new todo text to parent
    $$.onMount?.forEach(fn => fn());
    emit('add', newTodo.trim());

    // Reset form
    newTodo = '';
    error = null;
  };
</script>

<form onsubmit={handleSubmit} class="add-form">
  <label>
    <span class="visually-hidden">Add new todo:</span>
    <input
      type="text"
      placeholder="What needs to be done?"
      bind:value={newTodo}
      class="todo-input"
    />
  </label>

  {if (error) <div class="error-message">{error}</div> <else>
    <button type="submit" class="add-btn">➕ Add Todo</button>
  </else>}
</form>

<style>
  .add-form {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }

  .todo-input {
    flex: 1;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    transition: border-color 0.2s;
  }

  .todo-input:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  .add-btn {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    background: #6366f1;
    color: #fff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    white-space: nowrap;
  }

  .add-btn:hover {
    background: #4f46e5;
  }

  .add-btn:active {
    transform: scale(0.98);
  }

  .error-message {
    color: #ef4444;
    font-size: 0.875rem;
    padding: 0.25rem;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }
</style>
