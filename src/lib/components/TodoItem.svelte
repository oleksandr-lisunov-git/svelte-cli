<script>
  let props = $props<{
    todo: { id: number; title: string; completed: boolean };
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
  }>();
</script>

<div class="todo-item">
  <button
    class="checkbox"
    onclick={() => props.onToggle(props.todo.id)}
    aria-pressed={props.todo.completed}
  >
    {if (props.todo.completed) <span class="check">✓</span> <else><span></span>}
  </if>

  <span class="title">
    {if (props.todo.completed) <span class="completed">{props.todo.title}</span> <else>{props.todo.title}</else>}
  </span>

  <button
    class="delete"
    onclick={() => props.onDelete(props.todo.id)}
    aria-label="Delete todo"
  >
    ×
  </button>
</div>

<style>
  .todo-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .checkbox {
    width: 24px;
    height: 24px;
    border: 2px solid #6366f1;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
  }

  .checkbox:hover {
    background: #e0e7ff;
  }

  .check {
    color: #fff;
    font-weight: bold;
    font-size: 16px;
  }

  .title {
    flex: 1;
    transition: all 0.2s;
  }

  .completed {
    text-decoration: line-through;
    color: #999;
  }

  .delete {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 24px;
    color: #999;
    padding: 0.25rem;
    transition: color 0.2s;
  }

  .delete:hover {
    color: #ef4444;
  }
</style>
