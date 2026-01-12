import { CopyrightObject } from "./CopyrightObject";
import { ExternalUrlObject } from "./ExternalUrlObject";
import { ImageObject } from "./ImageObject";

export type ShowBase = {
	available_markets: String[];
	copyrights: CopyrightObject[];
	description: String;
	html_description: String;
	explicit: Boolean;
	external_urls: ExternalUrlObject;
	href: String;
	id: String;
	images: ImageObject[];
	is_externally_hosted: Boolean;
	languages: String[];
	media_type: String;
	name: String;
	publisher: String;
	type: "show";
	uri: String;
	total_episodes: Number;
};