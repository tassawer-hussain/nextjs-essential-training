async function getMountain() {
  const res = await fetch("https://snowtooth-api-rest.fly.dev");
  return res.json();
}

export default async function MountainPage() {
	const data = await getMountain();

  return (
    <div>
      <h1>Mountain Page</h1>
	  <table>
		<thead>
			<tr>
				<th>Lift Name</th>
				<th>Current Status</th>
			</tr>
		</thead>
		<tbody>
			{data.map( (lift) => {
				return (
					<tr key={lift.id}>
						<td>{lift.name}</td>
						<td>{lift.status}</td>
					</tr>
				);
				// <tr key={lift.id}>
				// 	<td>{lift.name}</td>
				// 	<td>{lift.status}</td>
				// </tr>
			})}
		</tbody>
	  </table>
    </div>
  );
}