import { useState, FC, FormEvent, ChangeEvent } from 'react';
import { FaRegCircle, FaCheckCircle, FaRegTrashAlt } from "react-icons/fa";


interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const generateId = (): string => {
  const time = Date.now().toString(36)
  const randomPart = Math.random().toString(36).substring(2) 
  return time + randomPart
};

const App: FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: generateId(), text: 'Respond to urgent emails', completed: true },
    { id: generateId(), text: 'Buy groceries', completed: false },
    { id: generateId(), text: 'Go to the gym', completed: false },
  ]);

  const [newTodo, setNewTodo] = useState<string>('');

  const addTodo = (e: FormEvent): void => { 
    e.preventDefault();
    if (newTodo.trim() === '') return;

    const newTodoItem: Todo = { 
      id: generateId(),
      text: newTodo.trim(),
      completed: false,
    };

    setTodos([newTodoItem, ...todos]);
    setNewTodo('');
  };

  const toggleComplete = (id: string): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string): void => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  interface TodoItemProps {
      todo: Todo;
  }

  const TodoItem: FC<TodoItemProps> = ({ todo }) => (
    <div
      className="flex items-center justify-between p-4 border-b border-gray-200 transition duration-150 ease-in-out hover:bg-gray-50"
    >
      <div className="flex items-center flex-1 min-w-0" onClick={() => toggleComplete(todo.id)}>
        <button
          className="w-6 h-6 mr-4 focus:outline-none transition-transform duration-150"
          aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {todo.completed ? (
            <FaCheckCircle className="w-6 h-6 text-gray-900 fill-gray-900 stroke-white" />
          ) : (
            <FaRegCircle className="w-6 h-6 text-gray-400" />
          )}
        </button>
        <span
          className={`text-lg font-inter truncate ${
            todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-gray-400 hover:text-red-600 p-2 rounded-full transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-opacity-50 ml-4"
        aria-label="Delete todo"
      >
        <FaRegTrashAlt className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-4 sm:p-8 font-grotesk">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-xl overflow-hidden border border-gray-200">
        
        <div className="p-6 bg-black text-white flex justify-between items-center rounded-t-lg">
          
          <div className="flex gap-2">
              <div className="bg-gray-400 rounded-full w-3 h-3 shadow-xl"></div>
              <div className="bg-white rounded-full w-3 h-3 shadow-xl"></div>
               <div className="bg-gray-400 rounded-full w-3 h-3"></div>
          </div>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide">
              Todo List
          </h1>
        </div>

        <form onSubmit={addTodo} className="p-6 border-b border-gray-400">
          <div className="flex space-x-3">
            <input
              type="text"
              className="flex-1 p-3 text-lg text-gray-900 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900 transition-colors placeholder:text-gray-500"
              placeholder="What needs to be done?"
              value={newTodo}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)}
              aria-label="New todo text"
            />
            <button
              type="submit"
              className="p-3 bg-black text-white font-bold rounded-lg hover:bg-gray-700 transition-colors shadow-md flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-gray-900"
              aria-label="Add todo"
            >
              Add to list
            </button>
          </div>
        </form>

        <div className="divide-y divide-gray-100">
          {todos.length > 0 ? (
            todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          ) : (
            <div className="p-8 text-center text-gray-500 italic">
              Add a new task to begin!
            </div>
          )}
        </div>


      </div>
    </div>
  );
};

export default App;