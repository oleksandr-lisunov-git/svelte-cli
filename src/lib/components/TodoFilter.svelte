<script>
  let props = $props<{
    model: 'all' | 'active' | 'done';
    options: ('all' | 'active' | 'done')[];
  }>();
</script>

<div class="filter-tabs">
  {$loop(option, props.options) => <>
    <button
      class="tab {if (props.model === option) 'active'}"
      onclick={() => $event.stopPropagation(); emit('filter', option)}
      on:stopPropagation
    >
      {option}
    </button>
  </>}
</div>

<style>
  .filter-tabs {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
  }

  .tab {
    padding: 0.375rem 0.875rem;
    font-size: 0.875rem;
    font-weight: 500;
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.2s;
  }

  .tab:hover {
    background: #f3f4f6;
  }

  .tab.active {
    background: #6366f1;
    color: #fff;
  }
</style>
