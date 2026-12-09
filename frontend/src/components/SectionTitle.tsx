export default function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
	return (
		<div className="flex flex-col items-center mb-6 sm:mb-10">
			<h2 id={id} className="font-display font-bold uppercase tracking-wide text-3xl sm:text-4xl text-navy text-center">
				{children}
			</h2>
			<span aria-hidden className="mt-3 h-1 w-14 rounded-full bg-teal" />
		</div>
	);
}
