import { ExternalUrlObject } from "./ExternalUrlObject";
import { FollowersObject } from "./FollowersObject";
import { ImageObject } from "./ImageObject";

export type ArtistObject = {
	external_urls?: ExternalUrlObject;
	followers?: FollowersObject;
	genres?: String[];
	href?: String;
	id?: String;
	images?: ImageObject[];
	name?: String;
	popularity?: Number;
	type?: "artist";
	uri?: String;
};