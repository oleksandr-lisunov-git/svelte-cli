<script>
  // State management with Svelte 5 runes
  let todos = $state<{ id: number; title: string; completed: boolean }[]>([]);
  let isLoading = $state(false);
  let error = $state<string | null>(null);
  let filter = $state<'all' | 'active' | 'done'>('all');

  // Fetch todos from mock API when component mounts
  onMount(async () => {
    isLoading = true;
    try {
      const res = await fetch('/api/todos');
      if (!res.ok) throw new Error('Failed to load todos');
      todos = await res.json();

      // Load persisted todos from localStorage
      const stored = localStorage.getItem('todos');
      if (stored && JSON.parse(stored).length > 0) {
        todos = JSON.parse(stored);
      }
    } catch (e) {
      error = 'Failed to load todos';
    } finally {
      isLoading = false;
    }
  });

  // Add new todo handler
  const handleAddTodo = (text: string) => {
    if (!text) return;

    // Create new todo with unique ID
    const newTodo: { id: number; title: string; completed: boolean } = {
      id: Date.now(),
      title: text,
      completed: false
    };

    todos.push(newTodo);

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  // Toggle todo completion status
  const handleToggle = (id: number) => {
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1) return;

    todos[todoIndex].completed = !todos[todoIndex].completed;

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  // Delete todo from list
  const handleDelete = (id: number) => {
    todos = todos.filter(t => t.id !== id);

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
  };
</script>

<div class="container">
  <header>
    <h1>📝 Todo List</h1>
    <p class="subtitle">Svelte 5 Demo Project</p>
  </header>

  {#if (isLoading)}
    <div class="loading">⚡ Loading todos...</div>
  {:else if (error)}
    <div class="error">{error}</div>
  {:else}
    <!-- Import and wire all components together -->
    <AddTodoForm on:add={() => handleAddTodo($event)} />
    <TodoList
      todos={todos}
      filter={filter}
      onToggle={() => handleToggle($event)}
      onDelete={() => handleDelete($event)}
    />
    <TodoFilter model={filter} options={['all', 'active', 'done']} on:filter={(e) => { filter = e; }} />
  {/if}
</div>

<style>
  .container {
    max-width: 600px;
    margin: 2rem auto;
    padding: 0 1rem;
  }

  header {
    text-align: center;
    margin-bottom: 2rem;
  }

  h1 {
    font-size: 2.5rem;
    color: #1a1a1a;
    margin: 0 0 0.5rem 0;
  }

  .subtitle {
    color: #666;
    margin: 0;
    font-size: 1rem;
  }

  .loading {
    text-align: center;
    padding: 2rem;
    color: #6366f1;
    font-size: 1.125rem;
  }

  .error {
    background: #fef2f2;
    border: 1px solid #ef4444;
    color: #b91c1c;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
  }

  @media (max-width: 600px) {
    .container {
      margin: 0;
    }

    h1 {
      font-size: 2rem;
    }
  }
</style>
