import { ExternalUrlObject } from "./ExternalUrlObject";
import { FollowersObject } from "./FollowersObject";
import { ImageObject } from "./ImageObject";

export type PublicUserObject = {
	display_name?: String;
	external_urls?: ExternalUrlObject;
	followers?: FollowersObject;
	href?: String;
	id?: String;
	images?: ImageObject[];
	type?: "user";
	uri?: String;
};