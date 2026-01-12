import { ExternalUrlObject } from "./ExternalUrlObject";
import { FollowersObject } from "./FollowersObject";

export type PlaylistUserObject = {
	external_urls?: ExternalUrlObject;
	followers?: FollowersObject;
	href?: String;
	id?: String;
	type?: "user";
	uri?: String;
};