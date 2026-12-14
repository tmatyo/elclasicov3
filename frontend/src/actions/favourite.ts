"use server";
import { ChooseFavouriteResults } from "@/types/app";

const TEAMS = ["real", "barca"];

export async function chooseFavourite(favourite: string): Promise<ChooseFavouriteResults> {
	if (!TEAMS.includes(favourite)) {
		return { success: false, error: "Invalid team" };
	}
	if (!process.env.API_ENDPOINT || !process.env.API_CHOOSE_FAVOURITE || !process.env.API_KEY) {
		return { success: false, error: "API is not configured" };
	}

	const url = `${process.env.API_ENDPOINT}${process.env.API_CHOOSE_FAVOURITE}`;

	try {
		const response = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-API-Key": process.env.API_KEY },
			body: JSON.stringify({ favourite }),
			cache: "no-store",
		});
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}
		const { real, barca } = await response.json();
		return { success: true, error: null, real, barca };
	} catch (e: unknown) {
		return { success: false, error: e instanceof Error ? e.message : "Unknown error" };
	}
}
