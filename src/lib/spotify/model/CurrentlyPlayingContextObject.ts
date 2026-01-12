import { DeviceObject } from "./DeviceObject";
import { ContextObject } from "./ContextObject";
import { TrackObject } from "./TrackObject";
import { EpisodeObject } from "./EpisodeObject";
import { DisallowsObject } from "./DisallowsObject";

export type CurrentlyPlayingContextObject = {
	device?: DeviceObject;
	repeat_state?: String;
	shuffle_state?: Boolean;
	context?: ContextObject;
	timestamp?: Number;
	progress_ms?: Number;
	is_playing?: Boolean;
	item?: (TrackObject | EpisodeObject);
	currently_playing_type?: String;
	actions?: DisallowsObject;
};