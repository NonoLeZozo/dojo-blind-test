import { ContextObject } from "./ContextObject";
import { TrackObject } from "./TrackObject";
import { EpisodeObject } from "./EpisodeObject";
import { DisallowsObject } from "./DisallowsObject";

export type CurrentlyPlayingObject = {
	context?: ContextObject;
	timestamp?: Number;
	progress_ms?: Number;
	is_playing?: Boolean;
	item?: (TrackObject | EpisodeObject);
	currently_playing_type?: String;
	actions?: DisallowsObject;
};