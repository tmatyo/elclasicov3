"use client";
import { CountdownProps } from "@/types/app";
import { useEffect, useState } from "react";

export default function Countdown({ time, passMatchTimeToParent }: CountdownProps) {
	const [countDown, setCountDown] = useState({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});

	const startCountDown = (countDown: number) => {
		const days = 1000 * 60 * 60 * 24;
		const hours = 1000 * 60 * 60;
		const minutes = 1000 * 60;
		const seconds = 1000;

		setCountDown({
			days: Math.floor(countDown / days),
			hours: Math.floor((countDown % days) / hours),
			minutes: Math.floor((countDown % hours) / minutes),
			seconds: Math.floor((countDown % minutes) / seconds),
		});
	};

	useEffect(() => {
        if(!time) return;
		let first: boolean = true;
		let target: number = 0;

		const t = setInterval(() => {
			// there is no el clasico scheduled right now
			if (time?.length === 0) {
				clearInterval(t);
				return;
			}

			const oneDayInThePast = -86400000;
			const now = new Date();

			if (first) {
				// "DD.MM. HH:MM" (year omitted) or "DD.MM.YYYY" (far-future match, kickoff time not known yet)
				const matchTime: string[] = time.replace(" ", "").replace(":", ".").split(".");
				const hasYear = /^\d{4}$/.test(matchTime[2]);
				const deadline: Date = hasYear
					? new Date(parseInt(matchTime[2]), parseInt(matchTime[1]) - 1, parseInt(matchTime[0]))
					: new Date(
							now.getFullYear(),
							parseInt(matchTime[1]) - 1,
							parseInt(matchTime[0]),
							parseInt(matchTime[2]),
							parseInt(matchTime[3]),
						);
				const proposedCountDown = deadline.valueOf() - now.valueOf();

				// if the date is in the past but not longer than 24h,
				// lets assume it was played in the last 24h and
				// turn off the countdown until the next run of the crawler
				if (proposedCountDown < 0 && proposedCountDown > oneDayInThePast) {
					clearInterval(t);
					return;
				}
				// if the date suppose to be before yesterday,
				// lets assume the date is for next year
				else if (proposedCountDown < oneDayInThePast && !hasYear) {
					deadline.setFullYear(deadline.getFullYear() + 1);
				}

				passMatchTimeToParent(deadline);
				target = deadline.valueOf();
				first = false;
			}

			// otherwise start the countdown as is
			startCountDown(target - now.valueOf());
		}, 1000);
	}, [time]);

	const cells = [
		{ value: countDown.days, label: "Dní" },
		{ value: countDown.hours, label: "Hodín" },
		{ value: countDown.minutes, label: "Minút" },
		{ value: countDown.seconds, label: "Sekúnd" },
	];

	return (
		<div id="countdown" role="timer" className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-3xl mx-auto text-center text-white">
			{cells.map(({ value, label }) => (
				<div key={label} className="overflow-hidden rounded-lg sm:rounded-xl shadow-md shadow-navy/10">
					<div className="py-3 sm:py-6 bg-teal font-display font-bold tabular-nums leading-none text-4xl min-[420px]:text-5xl sm:text-7xl text-shadow-[1px_1px_5px_#136d6c]">
						{value}
					</div>
					<div className="py-1 sm:py-1.5 bg-navy font-display font-semibold uppercase tracking-wider text-[11px] min-[420px]:text-sm sm:text-base">
						{label}
					</div>
				</div>
			))}
		</div>
	);
}
