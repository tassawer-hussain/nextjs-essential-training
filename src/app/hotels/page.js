import HotelBlock from "./HotelBlock";

async function getHotels() {
  const res = await fetch("https://snowtooth-hotel-api.fly.dev");
  return res.json();
}

export default async function Page() {
	const data = await getHotels();
  	return (
		<main>
			<div>
				<h1>Hotels Details</h1>
				{/* <div>{JSON.stringify(data)}</div> */}
				{data.map( (hotel) => {
					return <HotelBlock id={hotel.id} key={hotel.id} name={hotel.name} capacity={hotel.capacity} />;
				})}
			</div>
		</main>
  );
}