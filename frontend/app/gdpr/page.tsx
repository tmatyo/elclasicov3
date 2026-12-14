import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/src/components/SectionTitle";

export const metadata: Metadata = {
	title: "Ochrana údajov | El Clasico",
	description: "Informácie o cookies a ukladaní údajov v prehliadači na stránke El Clasico",
};

export default function Gdpr() {
	return (
		<section className="px-4 py-10 sm:py-16">
			<div className="mx-auto w-full max-w-3xl">
				<SectionTitle>Ochrana údajov</SectionTitle>

				<div className="space-y-6 text-navy/80 leading-relaxed">
					<div>
						<h3 className="mb-2 font-display text-xl font-bold uppercase tracking-wide text-navy">Cookies</h3>
						<p>
							Používame iba technické cookies nevyhnutné pre chod webu. Nepoužívame analytické ani reklamné cookies a
							nesledujeme vás.
						</p>
					</div>

					<div>
						<h3 className="mb-2 font-display text-xl font-bold uppercase tracking-wide text-navy">
							Hlasovanie za obľúbený tím
						</h3>
						<p>
							Keď hlasujete v ankete „Komu fandíš ty?“, uložíme vo vašom prehliadači (localStorage) záznam o vašom
							výbere (<code className="rounded bg-mist px-1.5 py-0.5 text-sm">elclasico:favourite</code>). Slúži iba na
							to, aby sme vám po ďalšej návšteve zobrazili váš výber a zabránili opakovanému hlasovaniu. Tento údaj
							zostáva vo vašom prehliadači a môžete ho kedykoľvek odstrániť vymazaním údajov stránky.
						</p>
						<p className="mt-3">
							Na ochranu pred opakovaným hlasovaním server dočasne spracúva vašu IP adresu a údaj o prehliadači
							(user-agent). Uchovávajú sa iba v pamäti servera najviac 24 hodín a neukladáme ich do databázy. Do
							databázy sa ukladá iba celkový počet hlasov pre každý tím.
						</p>
					</div>

					<div>
						<h3 className="mb-2 font-display text-xl font-bold uppercase tracking-wide text-navy">Serverové logy</h3>
						<p>
							Server si pri každej návšteve zaznamenáva technické údaje o požiadavke (IP adresa, čas, adresa stránky a
							údaj o prehliadači). Používame ich výlučne na zabezpečenie webu a odstraňovanie chýb, nie na profilovanie
							návštevníkov ani na marketing. Uchovávame ich najviac 30 dní, potom sa automaticky zmažú.
						</p>
					</div>

					<Link href="/" className="inline-block underline hover:text-teal">
						← Späť na hlavnú stránku
					</Link>
				</div>
			</div>
		</section>
	);
}
