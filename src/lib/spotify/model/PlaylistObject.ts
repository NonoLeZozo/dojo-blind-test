import { ExternalUrlObject } from "./ExternalUrlObject";
import { FollowersObject } from "./FollowersObject";
import { ImageObject } from "./ImageObject";
import { PlaylistOwnerObject } from "./PlaylistOwnerObject";

export type PlaylistObject = {
	collaborative?: Boolean;
	description?: String;
	external_urls?: ExternalUrlObject;
	followers?: FollowersObject;
	href?: String;
	id?: String;
	images?: ImageObject[];
	name?: String;
	owner?: PlaylistOwnerObject;
	public?: Boolean;
	snapshot_id?: String;
	tracks?: ;
	type?: String;
	uri?: String;
};