"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import SectionTitle from "./SectionTitle";
import RealMadridLogo from "./RealMadridLogo";
import BarcelonaLogo from "./BarcelonaLogo";
import { chooseFavourite } from "../actions/favourite";
import { FetchResultFavourites } from "@/types/app";

type Team = "real" | "barca";

const STORAGE_KEY = "elclasico:favourite";
const listeners = new Set<() => void>();

const subscribe = (callback: () => void) => {
	listeners.add(callback);
	window.addEventListener("storage", callback);
	return () => {
		listeners.delete(callback);
		window.removeEventListener("storage", callback);
	};
};

const getSnapshot = (): Team | null => {
	try {
		const value = localStorage.getItem(STORAGE_KEY);
		return value === "real" || value === "barca" ? value : null;
	} catch {
		return null;
	}
};

const getServerSnapshot = () => null;

const saveVote = (team: Team) => {
	try {
		localStorage.setItem(STORAGE_KEY, team);
	} catch {}
	listeners.forEach((listener) => listener());
};

const TEAMS: { id: Team; name: string; Logo: () => React.JSX.Element }[] = [
	{ id: "real", name: "Real Madrid", Logo: RealMadridLogo },
	{ id: "barca", name: "Barcelona", Logo: BarcelonaLogo },
];

export const ChooseFavourite = ({ data }: { data: FetchResultFavourites }) => {
	const [counts, setCounts] = useState({ real: data?.real ?? 0, barca: data?.barca ?? 0 });
	const [pending, setPending] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const inFlight = useRef(false);
	const voted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	const total = counts.real + counts.barca;
	const realShare = total > 0 ? (counts.real / total) * 100 : 50;
	const percent = (value: number) => (total > 0 ? Math.round((value / total) * 100) : 0);

	const vote = async (team: Team) => {
		if (inFlight.current || voted) return;
		inFlight.current = true;
		setPending(true);
		setError(null);

		const result = await chooseFavourite(team);
		if (result.success) {
			setCounts({ real: result.real ?? counts.real, barca: result.barca ?? counts.barca });
			saveVote(team);
		} else {
			setError(result.error);
		}

		setPending(false);
		inFlight.current = false;
	};

	const locked = pending || voted !== null;

	return (
		<section id="favourites" className="px-4 py-10 sm:py-16">
			<div className="mx-auto w-full max-w-3xl">
				<SectionTitle>Komu fandíš ty?</SectionTitle>

				<div className="grid grid-cols-2 gap-3 sm:gap-6">
					{TEAMS.map(({ id, name, Logo }) => {
						const selected = voted === id;
						return (
							<button
								key={id}
								type="button"
								onClick={() => vote(id)}
								disabled={locked}
								aria-pressed={selected}
								className={[
									"group relative flex flex-col items-center gap-3 rounded-2xl border-2 px-3 py-5 sm:py-8 transition",
									selected ? "border-teal bg-navy text-white shadow-lg" : "border-mist bg-white text-navy",
									!locked && "cursor-pointer hover:-translate-y-1 hover:border-teal hover:shadow-lg",
									locked && !selected && "opacity-50 grayscale",
									locked && "cursor-default",
								]
									.filter(Boolean)
									.join(" ")}
							>
								{selected && (
									<span className="absolute -top-3 rounded-full bg-teal px-3 py-0.5 font-display text-xs font-bold uppercase tracking-wider text-navy">
										Tvoj tím
									</span>
								)}
								<div className="h-24 min-[420px]:h-28 sm:h-36 w-full">
									<Logo />
								</div>
								<span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide">{name}</span>
							</button>
						);
					})}
				</div>

				<p aria-live="polite" className="mt-4 min-h-6 text-center text-sm sm:text-base text-navy/70">
					{error === "rate_limited"
						? "Z tejto adresy si už dnes hlasoval. Skús to zajtra."
						: error
							? "Hlas sa nepodarilo uložiť. Skús to prosím znova."
							: voted
								? "Ďakujeme za tvoj hlas!"
								: pending
									? "Ukladám tvoj hlas…"
									: "Vyber si svoj tím. Hlasovať môžeš iba raz."}
				</p>

				<div className="mt-6 sm:mt-8">
					<div className="mb-2 flex items-end justify-between font-display font-bold uppercase tracking-wide text-navy">
						<div>
							<span className="text-3xl sm:text-4xl tabular-nums leading-none">{percent(counts.real)}%</span>
							<span className="ml-2 text-xs sm:text-sm font-semibold text-navy/60 tabular-nums">{counts.real}</span>
						</div>
						<div className="text-right">
							<span className="mr-2 text-xs sm:text-sm font-semibold text-navy/60 tabular-nums">{counts.barca}</span>
							<span className="text-3xl sm:text-4xl tabular-nums leading-none">{percent(counts.barca)}%</span>
						</div>
					</div>
					<div
						role="img"
						aria-label={`Real Madrid ${percent(counts.real)} %, Barcelona ${percent(counts.barca)} %`}
						className="flex h-4 sm:h-5 w-full overflow-hidden rounded-full bg-mist"
					>
						<div className="h-full bg-navy transition-[width] duration-700 ease-out" style={{ width: `${realShare}%` }} />
						<div className="h-full flex-1 bg-teal" />
					</div>
					<div className="mt-2 flex justify-between text-xs sm:text-sm font-semibold uppercase tracking-wider text-navy/70">
						<span>Real Madrid</span>
						<span>Barcelona</span>
					</div>
				</div>
			</div>
		</section>
	);
};
