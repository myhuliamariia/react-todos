import todos from "./todos";
import TodoList from "./Todolist";
function App() {
	const setDone = key => {
		// console.log("before snapshot", structuredClone(todos));
		const deed = todos.find(current => current.key === key);
		if(deed){
			deed.done = true
		}
		// console.log("after snapshot", structuredClone(todos));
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
				<TodoList list={todos} setDone={setDone}/>
			</main>
		</div>
	);
}

export default App;
