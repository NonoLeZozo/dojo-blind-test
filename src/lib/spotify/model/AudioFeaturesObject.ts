import { Key } from "./Key";
import { Loudness } from "./Loudness";
import { Mode } from "./Mode";
import { Tempo } from "./Tempo";
import { TimeSignature } from "./TimeSignature";

export type AudioFeaturesObject = {
	acousticness?: Number;
	analysis_url?: String;
	danceability?: Number;
	duration_ms?: Number;
	energy?: Number;
	id?: String;
	instrumentalness?: Number;
	key?: Key;
	liveness?: Number;
	loudness?: Loudness;
	mode?: Mode;
	speechiness?: Number;
	tempo?: Tempo;
	time_signature?: TimeSignature;
	track_href?: String;
	type?: "audio_features";
	uri?: String;
	valence?: Number;
};