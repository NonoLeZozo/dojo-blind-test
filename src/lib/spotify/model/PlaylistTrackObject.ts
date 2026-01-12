import { PlaylistUserObject } from "./PlaylistUserObject";
import { TrackObject } from "./TrackObject";
import { EpisodeObject } from "./EpisodeObject";

export type PlaylistTrackObject = {
	added_at?: String;
	added_by?: PlaylistUserObject;
	is_local?: Boolean;
	track?: (TrackObject | EpisodeObject);
};