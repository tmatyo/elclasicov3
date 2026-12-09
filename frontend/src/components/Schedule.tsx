"use client";
import Banner from "./Banner";
import Countdown from "./Countdown";
import { useEffect, useState } from "react";
import { FetchResultSchedule, ScheduleProps } from "@/types/app";

export default function Schedule(props: ScheduleProps) {
	const [matchTime, setMatchTime] = useState<Date | null>(null);
	const [schedule, setSchedule] = useState<FetchResultSchedule | null>(null);

	useEffect(() => {
		if (props.data.length > 0) {
			setSchedule(props.data[0]);
		}
	}, []);

	const getMatchTime = (datetime: Date) => setMatchTime(datetime);

	const formatMatchTime = (matchTime: Date) => {
		const options: Intl.DateTimeFormatOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
		return new Date(matchTime).toLocaleString("sk-SK", options);
	};

	const isClassicoPlanned = (): boolean => !!schedule?.away_team && !!schedule?.home_team && !!schedule?.time;

	const assertName = (team: string): string => (team.includes("Barcelona") ? "Barcelona" : "Real Madrid");

	return (
		schedule && (
			<section id="schedule" className="relative overflow-hidden bg-linear-to-b from-mist to-white pt-12 sm:pt-20 pb-10 sm:pb-16 px-4">
				<div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<div className="absolute size-[min(90vw,34rem)] rounded-full border border-teal/30" />
				</div>
				<div className="relative mx-auto w-full max-w-5xl">
					<h1 className="text-center font-display font-bold uppercase tracking-wide text-4xl min-[420px]:text-5xl md:text-6xl lg:text-7xl text-navy">
						Nasledujúce El Clasico
					</h1>
					<p className="mt-2 min-h-7 sm:min-h-9 text-center font-display font-semibold uppercase tracking-widest text-lg sm:text-2xl text-navy/70">
						{matchTime ? formatMatchTime(matchTime) : ""}
					</p>
					<Banner
						awayTeam={schedule ? assertName(schedule.away_team) : "-"}
						homeTeam={schedule ? assertName(schedule.home_team) : "-"}
						isPlanned={isClassicoPlanned()}
					/>
					<Countdown time={schedule?.time || ""} passMatchTimeToParent={getMatchTime} />
				</div>
			</section>
		)
	);
}
