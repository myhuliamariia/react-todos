import {useState} from "react";

export default function TodoAdd(props) {

	const [title, setTitle] = useState('');
	const [desc, setDesc] = useState('');
	const [image, setImage] = useState('');

	const formSubmitHaendler = (evt) => {
		evt.preventDefault();
		const newDeed = { title, desc, image, done: false };
		const date = new Date();
		newDeed.createdAt = date.toLocaleString();
		newDeed.key = date.getTime();
		props.add(newDeed);
		evt.target.reset();
	}

	const formResetHaendler = () => {
		setTitle('');
		setDesc('');
		setImage('');
	}

	const imageChangeHaendler = (evt) => {
		const cFiles = evt.target.files;
		if (cFiles.length > 0) {
			const fileReader = new FileReader();
			fileReader.onload = () => {
				setImage(fileReader.result);
			}
			fileReader.readAsDataURL(cFiles[0])
		} else {
			setImage(' ');
		}
	}

	return (
		<section>
			<h1>Creating a new deed</h1>
			<form onSubmit={formSubmitHaendler} onReset={formResetHaendler}>
				<div className="field">
					<label className="label">Title</label>
					<div className="control">
						<input className="input" value={title} onChange={(e) => setTitle(e.target.value)}/>
					</div>
				</div>

				<div className="field">
					<label className="label">Description</label>
					<div className="control">
						<textarea className="textarea" value={desc} onChange={(e) => setDesc(e.target.value)}/>
					</div>
				</div>

				<div className="field">
					<div className="file">
						<label className="file-label">
							<input className="file-input" type="file" accept="image/*" onChange={imageChangeHaendler}/>
							<span className="file-cta">
								<span className="file-label">
									Some img ...
								</span>
							</span>
						</label>
					</div>
				</div>

				<div className="field is-grouped is-grouped-right">
					<div className="control">
						<input type="reset" className="button is-warning is-light" value="Cбpoc"/>
					</div>


					<div className="control">
						<input type="submit" className="button is-primary" vаluе="Создать дело"/>
					</div>
				</div>

			</form>
		</section>
	)
}