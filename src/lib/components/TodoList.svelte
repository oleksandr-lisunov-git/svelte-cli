<script>
  let props = $props<{
    todos: { id: number; title: string; completed: boolean }[];
    filter?: 'all' | 'active' | 'done';
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
  }>();

  let filteredTodos = $derived(
    props.todos.filter(todo => {
      if (props.filter === 'done') return todo.completed;
      if (props.filter === 'active') return !todo.completed;
      return true;
    })
  );

  let activeCount = $derived(props.todos.filter(t => !t.completed).length);
  let doneCount = $derived(props.todos.filter(t => t.completed).length);
</script>

<div class="todo-list">
  <div class="list-container">
    {#if (filteredTodos.length === 0)}
      <p class="empty-message">No todos found</p>
    {:else}
      {$loop(todo, filteredTodos) => <>
        <TodoItem
          todo={todo}
          onToggle={() => props.onToggle($current.item.index)}
          onDelete={() => props.onDelete($current.item.index)}
        />
      </>}
    </if>
  </div>

  <div class="stats">
    {#if (activeCount > 0 || doneCount > 0)}
      <span>{activeCount} pending</span>
      <span>•</span>
      <span>{doneCount} completed</span>
    {/if}
  </div>
</div>

<style>
  .todo-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .list-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .empty-message {
    text-align: center;
    color: #999;
    padding: 2rem;
  }

  .stats {
    display: flex;
    justify-content: center;
    gap: 1rem;
    color: #666;
    font-size: 0.875rem;
  }
</style>
