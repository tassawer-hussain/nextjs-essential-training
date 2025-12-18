"use client";
import Image from "next/image";

export default function HotelBlock({id, name, capacity}) {
	const imageLoader = ({src}) => {
		return `./hotels/${src}.jpeg`;
	}
	return (
		<div>
			<h2 key={id}>{name}</h2>
			<p>Capacity: {capacity}</p>
			<Image src={id} alt={name} width={300} height={300} loader={imageLoader} />
		</div>
	);
}