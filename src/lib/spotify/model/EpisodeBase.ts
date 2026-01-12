import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";
import { ResumePointObject } from "./ResumePointObject";
import { EpisodeRestrictionObject } from "./EpisodeRestrictionObject";

export type EpisodeBase = {
	audio_preview_url: String;
	description: String;
	html_description: String;
	duration_ms: Number;
	explicit: Boolean;
	external_urls: ExternalUrlObject;
	href: String;
	id: String;
	images: ImageObject[];
	is_externally_hosted: Boolean;
	is_playable: Boolean;
	language?: String;
	languages: String[];
	name: String;
	release_date: String;
	release_date_precision: "year" | "month" | "day";
	resume_point: ResumePointObject;
	type: "episode";
	uri: String;
	restrictions?: EpisodeRestrictionObject;
};