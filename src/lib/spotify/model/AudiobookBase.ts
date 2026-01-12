import { AuthorObject } from "./AuthorObject";
import { CopyrightObject } from "./CopyrightObject";
import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";
import { NarratorObject } from "./NarratorObject";

export type AudiobookBase = {
	authors: AuthorObject[];
	available_markets: String[];
	copyrights: CopyrightObject[];
	description: String;
	html_description: String;
	edition?: String;
	explicit: Boolean;
	external_urls: ExternalUrlObject;
	href: String;
	id: String;
	images: ImageObject[];
	languages: String[];
	media_type: String;
	name: String;
	narrators: NarratorObject[];
	publisher: String;
	type: "audiobook";
	uri: String;
	total_chapters: Number;
};