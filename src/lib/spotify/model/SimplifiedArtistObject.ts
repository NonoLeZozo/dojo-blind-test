import { ExternalUrlObject } from "./ExternalUrlObject";

export type SimplifiedArtistObject = {
	external_urls?: ExternalUrlObject;
	href?: String;
	id?: String;
	name?: String;
	type?: "artist";
	uri?: String;
};