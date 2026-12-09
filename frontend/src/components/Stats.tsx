"use client";
import { StatProps, FetchResultStats } from "@/types/app";
import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const statusQuo = {
	id: 0,
	matches: 0,
	barca: 0,
	draw: 0,
	real: 0,
	barca_goals: 0,
	real_goals: 0,
	avg_attendance: 0,
	created_at: "",
};

export default function Stats(props: StatProps) {
	const [stats, setStats] = useState<FetchResultStats>(statusQuo);

	useEffect(() => {
		if (props.data.length > 0) {
			setStats(props.data[0]);
		}
	}, []);

	const items = [
		{ label: "Zápasy", value: stats.matches },
		{ label: "Barcelona", value: stats.barca },
		{ label: "Remíza", value: stats.draw },
		{ label: "Real Madrid", value: stats.real },
		{ label: "Na góly", value: `${stats.barca_goals}:${stats.real_goals}` },
		{ label: "Priemerná návštevnosť", value: stats.avg_attendance.toLocaleString("sk-SK", { maximumFractionDigits: 0 }) },
	];

	return (
		stats !== statusQuo && (
			<section id="stats" className="px-4 py-10 sm:py-16">
				<div className="mx-auto w-full max-w-6xl">
					<SectionTitle>Štatistiky</SectionTitle>
					<dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
						{items.map(({ label, value }) => (
							<div
								key={label}
								className="flex flex-col-reverse justify-center items-center gap-1 rounded-xl bg-navy px-3 py-5 sm:py-6 text-center text-white"
							>
								<dt className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/80">{label}</dt>
								<dd className="m-0 font-display font-bold tabular-nums leading-none whitespace-nowrap text-4xl sm:text-5xl lg:text-4xl xl:text-[2.6rem]">{value}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>
		)
	);
}
