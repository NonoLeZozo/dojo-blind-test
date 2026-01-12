import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";
import { ResumePointObject } from "./ResumePointObject";
import { ChapterRestrictionObject } from "./ChapterRestrictionObject";

export type ChapterBase = {
	audio_preview_url: String;
	available_markets?: String[];
	chapter_number: Number;
	description: String;
	html_description: String;
	duration_ms: Number;
	explicit: Boolean;
	external_urls: ExternalUrlObject;
	href: String;
	id: String;
	images: ImageObject[];
	is_playable: Boolean;
	languages: String[];
	name: String;
	release_date: String;
	release_date_precision: "year" | "month" | "day";
	resume_point: ResumePointObject;
	type: "episode";
	uri: String;
	restrictions?: ChapterRestrictionObject;
};