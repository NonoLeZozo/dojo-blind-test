import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";
import { AlbumRestrictionObject } from "./AlbumRestrictionObject";

export type AlbumBase = {
	album_type: "album" | "single" | "compilation";
	total_tracks: Number;
	available_markets: String[];
	external_urls: ExternalUrlObject;
	href: String;
	id: String;
	images: ImageObject[];
	name: String;
	release_date: String;
	release_date_precision: "year" | "month" | "day";
	restrictions?: AlbumRestrictionObject;
	type: "album";
	uri: String;
};