import { ExplicitContentSettingsObject } from "./ExplicitContentSettingsObject";
import { ExternalUrlObject } from "./ExternalUrlObject";
import { FollowersObject } from "./FollowersObject";
import { ImageObject } from "./ImageObject";

export type PrivateUserObject = {
	country?: String;
	display_name?: String;
	email?: String;
	explicit_content?: ExplicitContentSettingsObject;
	external_urls?: ExternalUrlObject;
	followers?: FollowersObject;
	href?: String;
	id?: String;
	images?: ImageObject[];
	product?: String;
	type?: String;
	uri?: String;
};