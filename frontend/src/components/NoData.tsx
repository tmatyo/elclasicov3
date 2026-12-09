import { refresh } from "@/src/actions/refresh";

export default function NoData() {
	return (
		<div className="w-full flex flex-col items-center justify-center py-20 text-center">
			<div className="text-5xl mb-4">⚠️</div>
			<h2 className="text-3xl font-bold text-navy font-display uppercase tracking-wide">Niečo sa pokazilo</h2>
			<p className="mt-2 text-navy/60 max-w-md">Žiadne dáta k dispozícii. Skúste to znova neskôr.</p>
			<form action={refresh}>
				<button className="mt-6 px-5 py-2 bg-navy text-white rounded-full hover:bg-teal hover:text-navy font-semibold transition cursor-pointer">
					Skúsiť znova
				</button>
			</form>
		</div>
	);
}
