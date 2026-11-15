<script lang="ts">
  // State management with Svelte 5 runes
  const state = $state({
    todos: [] as { id: number; title: string; completed: boolean }[],
    isLoading: false,
    error: null as string | null,
    filter: 'all' as 'all' | 'active' | 'done',
  });

  // Fetch todos from mock API when component mounts
  onMount(async () => {
    state.isLoading = true;
    try {
      const res = await fetch('/api/todos');
      if (!res.ok) throw new Error('Failed to load todos');
      state.todos = await res.json();

      // Load persisted todos from localStorage
      const stored = localStorage.getItem('todos');
      if (stored && JSON.parse(stored).length > 0) {
        state.todos = JSON.parse(stored);
      }
    } catch (e) {
      state.error = 'Failed to load todos';
    } finally {
      state.isLoading = false;
    }
  });

  // Add new todo handler
  const handleAddTodo = (text: string) => {
    if (!text) return;

    // Create new todo with unique ID
    const newTodo: { id: number; title: string; completed: boolean } = {
      id: Date.now(),
      title: text,
      completed: false,
    };

    state.todos.push(newTodo);

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(state.todos));
  };

  // Toggle todo completion status
  const handleToggle = (id: number) => {
    const todoIndex = state.todos.findIndex(t => t.id === id);
    if (todoIndex === -1) return;

    state.todos[todoIndex].completed = !state.todos[todoIndex].completed;

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(state.todos));
  };

  // Delete todo from list
  const handleDelete = (id: number) => {
    state.todos = state.todos.filter(t => t.id !== id);

    // Persist to localStorage
    localStorage.setItem('todos', JSON.stringify(state.todos));
  };

  $state.expose(handleAddTodo, handleToggle, handleDelete);
</script>

<div class="container">
  <header>
    <h1>📝 Todo List</h1>
    <p class="subtitle">Svelte 5 Demo Project</p>
  </header>

  {#if (state.isLoading)}
    <div class="loading">⚡ Loading todos...</div>
  {:else if (state.error)}
    <div class="error">{state.error}</div>
  {:else}
    <!-- Import and wire all components together -->
    <AddTodoForm on:add={handleAddTodo} />
    <TodoList
      todos={state.todos}
      filter={state.filter}
      onToggle={handleToggle}
      onDelete={handleDelete}
    />
    <TodoFilter model={state.filter} options={['all', 'active', 'done']} on:filter={(e) => { state.filter = e; }} />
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
