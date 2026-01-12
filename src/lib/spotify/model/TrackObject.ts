import { SimplifiedAlbumObject } from "./SimplifiedAlbumObject";
import { ArtistObject } from "./ArtistObject";
import { ExternalIdObject } from "./ExternalIdObject";
import { ExternalUrlObject } from "./ExternalUrlObject";
import { LinkedTrackObject } from "./LinkedTrackObject";
import { TrackRestrictionObject } from "./TrackRestrictionObject";

export type TrackObject = {
	album?: SimplifiedAlbumObject;
	artists?: ArtistObject[];
	available_markets?: String[];
	disc_number?: Number;
	duration_ms?: Number;
	explicit?: Boolean;
	external_ids?: ExternalIdObject;
	external_urls?: ExternalUrlObject;
	href?: String;
	id?: String;
	is_playable?: Boolean;
	linked_from?: LinkedTrackObject;
	restrictions?: TrackRestrictionObject;
	name?: String;
	popularity?: Number;
	preview_url?: String;
	track_number?: Number;
	type?: "track";
	uri?: String;
	is_local?: Boolean;
};