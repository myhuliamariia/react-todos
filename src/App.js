import initialTodos from "./todos";
import TodoList from "./Todolist";

import {useState} from 'react' ;

function App() {
	const [todos, setTodos] = useState(initialTodos);
	const setDone = key => {
		const newTodos = [...todos];
		const deed = newTodos.find(current=>current.key===key);
		if (deed) {
			deed.done = true
			setTodos(newTodos);
		}
	};

	const deleteDeed = (key) => {
		setTodos(prev => prev.filter(todo => todo.key !== key));
	};

	return (
		<div className='container'>
			<nav className='navbar is-light'>
				<div className='navbar-brand'>
					 <span className='navbar-item is-uppercase'>
					   Todos
					 </span>
				</div>
			</nav>
			<main className='content px-6 py-6'>
				<TodoList list={todos} setDone={setDone} deleteDeed={deleteDeed}/>
			</main>
		</div>
	);
}

export default App;
