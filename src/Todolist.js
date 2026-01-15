export default function TodoList(props){
	return (
		<section>
			<h1>Tasks</h1>
			<table className='table is-hoverable is-fullwidth'>
				<tbody>
				{props.list.map(item=>(
					<tr key={item.key}>
						<td>
							{item.done && <del>{item.title}</del>}
							{!item.done && item.title}
						</td>
						<td>
							<button className='button is-success' title='Done' disabled={item.done} onClick={() => {props.setDone(item.key)}}>
								{item.done ? "☑" : "☐"}
							</button>
						</td>
						<td>
							<button className='button is-danger' title="Delete" onClick={() => {props.deleteDeed(item.key)}}>
								&#9746;
							</button>
						</td>
					</tr>
				))}
				</tbody>
			</table>
		</section>
	)
}