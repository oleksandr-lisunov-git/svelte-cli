import { json } from '@sveltejs/kit';
import todos from '../../../../static/todos.json';

const PORT = 5174;

export async function GET({ url }) {
  const filterCompleted = url.searchParams.get('completed') === 'true';

  let result = todos;
  if (filterCompleted) {
    result = todos.filter(todo => todo.completed);
  }

  // Simulate network delay for realistic loading states
  await new Promise(resolve => setTimeout(resolve, 500));

  return json(result);
}
