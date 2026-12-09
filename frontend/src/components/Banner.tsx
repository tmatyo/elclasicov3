import { BannerProps } from "@/types/app";
import RealMadridLogo from "./RealMadridLogo";
import BarcelonaLogo from "./BarcelonaLogo";

export default function Banner({ awayTeam, homeTeam, isPlanned }: BannerProps) {
	const getLogo = (team: string) => (team.includes("Barcelona") ? <BarcelonaLogo /> : <RealMadridLogo />);

	if (!isPlanned) {
		return <p className="text-center my-10 text-lg text-navy/70">Nie je naplánované žiadne El clasico :(</p>;
	}

	return (
		<div className="flex items-center justify-center gap-4 sm:gap-10 md:gap-16 w-full mx-auto my-6 sm:my-10">
			<div className="h-28 min-[420px]:h-36 sm:h-48 lg:h-56 flex-1 min-w-0">{getLogo(homeTeam)}</div>
			<div
				aria-label="versus"
				className="shrink-0 flex items-center justify-center size-12 sm:size-16 rounded-full bg-navy text-white font-display font-bold text-xl sm:text-2xl tracking-wider"
			>
				VS
			</div>
			<div className="h-28 min-[420px]:h-36 sm:h-48 lg:h-56 flex-1 min-w-0">{getLogo(awayTeam)}</div>
		</div>
	);
}
