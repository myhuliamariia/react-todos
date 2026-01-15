const date1 = new Date(2024, 6, 18, 10, 24);
const date2 = new Date(2024, 6, 19, 18, 22);

const todos = [
	{
		title: 'Make dinner',
		desc: 'some salad',
		image: '',
		done: true,
		createdAt: date1.toLocaleString(),
		key: date1.getTime()
	},
	{
		title: 'Read 4 chapters of the book',
		desc: 'chapter 3,4,5,6',
		image: '',
		done: false,
		createdAt: date2.toLocaleString(),
		key: date2.getTime()
	}
];

export default todos;