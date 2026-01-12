import { SimplifiedArtistObject } from "./SimplifiedArtistObject";
import { ExternalUrlObject } from "./ExternalUrlObject";
import { LinkedTrackObject } from "./LinkedTrackObject";
import { TrackRestrictionObject } from "./TrackRestrictionObject";

export type SimplifiedTrackObject = {
	artists?: SimplifiedArtistObject[];
	available_markets?: String[];
	disc_number?: Number;
	duration_ms?: Number;
	explicit?: Boolean;
	external_urls?: ExternalUrlObject;
	href?: String;
	id?: String;
	is_playable?: Boolean;
	linked_from?: LinkedTrackObject;
	restrictions?: TrackRestrictionObject;
	name?: String;
	preview_url?: String;
	track_number?: Number;
	type?: String;
	uri?: String;
	is_local?: Boolean;
};