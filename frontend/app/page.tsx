import { FetchResultData } from "@/types/app";
import { ChooseFavourite } from "@/src/components/ChooseFavourite";
import Schedule from "../src/components/Schedule";
import { useFetchData } from "@/src/service/fetchData";
import Fixtures from "@/src/components/Fixtures";
import Stats from "@/src/components/Stats";
import NoData from "@/src/components/NoData";

// data changes daily via the crawler; without this Next prerenders the page at build time and serves that frozen HTML
export const dynamic = "force-dynamic";

export default async function Home() {
	const { data, error } = await useFetchData<FetchResultData>();
	const { schedule, favourites, stats, fixtures } = data ?? { schedule: null, favourites: null, stats: null, fixtures: null };

	return (
		<>
			{schedule && schedule?.length > 0 && <Schedule data={schedule} />}
			{favourites && <ChooseFavourite data={favourites} />}
			{stats && stats?.length > 0 && <Stats data={stats} />}
			{fixtures && fixtures?.length > 0 && <Fixtures data={fixtures} />}
			{(error || !schedule && !favourites && !stats && !fixtures) && <NoData />}
		</>
	);
}
