"use client";
import { FixtureProps, FetchResultFixtures } from "@/types/app";
import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

export default function Fixtures(props: FixtureProps) {
	const [fixtures, setFixtures] = useState<FetchResultFixtures[]>([]);

	useEffect(() => {
		if (props.data.length > 0) {
			setFixtures(props.data);
		}
	}, []);

	const formatMatchTime = (matchDate: string) => {
		return new Date(matchDate).toLocaleDateString("sk-SK");
	};

	const getTitle = (event: string, attendance: string) => {
		return attendance.length > 0 ? `Súťaž: ${event}, ${attendance} divákov` : `Súťaž: ${event}`;
	};

	return (
		fixtures?.length > 0 && (
			<section id="fixtures" className="px-4 pt-6 pb-12 sm:pb-20">
				<div className="mx-auto w-full max-w-7xl">
					<SectionTitle>Hralo sa</SectionTitle>

					<ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 list-none m-0 p-0">
						{fixtures.map((row, index) => (
							<li key={index} className="min-w-0">
								<a
									title={getTitle(row.event, row.attendance)}
									href={row.link}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex h-full flex-col gap-3 rounded-xl bg-navy p-4 text-white no-underline shadow-md shadow-navy/10
										transition motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/25
										focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
								>
									<div className="flex items-center justify-between gap-3 text-xs sm:text-[13px] font-semibold uppercase tracking-wider">
										<span className="text-white/70">{formatMatchTime(row.date)}</span>
										<span className="truncate text-teal">{row.event}</span>
									</div>
									<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
										<span className={`text-right text-base sm:text-lg leading-tight ${row.home_team == row.winner ? "font-bold" : "text-white/70"}`}>
											{row.home_team}
										</span>
										<span className="rounded-md bg-teal px-2.5 py-0.5 font-display text-xl sm:text-2xl font-bold tabular-nums leading-tight">
											{row.score}
										</span>
										<span className={`text-left text-base sm:text-lg leading-tight ${row.away_team == row.winner ? "font-bold" : "text-white/70"}`}>
											{row.away_team}
										</span>
									</div>
									{row.attendance.length > 0 && (
										<div className="mt-auto text-center text-xs text-white/60">{row.attendance} divákov</div>
									)}
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>
		)
	);
}
