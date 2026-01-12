import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";
import { PlaylistOwnerObject } from "./PlaylistOwnerObject";
import { PlaylistTracksRefObject } from "./PlaylistTracksRefObject";

export type SimplifiedPlaylistObject = {
	collaborative?: Boolean;
	description?: String;
	external_urls?: ExternalUrlObject;
	href?: String;
	id?: String;
	images?: ImageObject[];
	name?: String;
	owner?: PlaylistOwnerObject;
	public?: Boolean;
	snapshot_id?: String;
	tracks?: PlaylistTracksRefObject;
	type?: String;
	uri?: String;
};