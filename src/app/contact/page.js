export default function Page() {

	async function handleSubmit(formData) {
		'use server';
		const formFields = {
			email: formData.get('email'),
			message: formData.get('message'),
		};
		console.log("formFields", formFields);
		console.log("TODO: Send these form field values to a backend");

		return formFields;
	}
  return (
    <main className="max-w-md mx-auto p-6 bg-white shadow-md rounded-md">
		<div className="text-2xl font-bold text-center mb-6">
			<h1>Contact Details</h1>
			<form className="space-y-4 bg-gray-100 p-4 rounded-md" action={handleSubmit}>
				<div>
					<label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
					<input type="email" id="email" name="email" required className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-gray-300 border-3"/>
				</div>
				<div>
					<label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
					<textarea id="message" name="message" required rows={5} className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-gray-300 border-3"/>
				</div>
				<button type="submit" className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Submit</button>
			</form>
		</div>
	</main>
  );
}