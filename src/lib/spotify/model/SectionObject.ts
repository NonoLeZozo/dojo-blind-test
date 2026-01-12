import { TimeSignature } from "./TimeSignature";

export type SectionObject = {
	start?: Number;
	duration?: Number;
	confidence?: Number;
	loudness?: Number;
	tempo?: Number;
	tempo_confidence?: Number;
	key?: Number;
	key_confidence?: Number;
	mode?: Number;
	mode_confidence?: Number;
	time_signature?: TimeSignature;
	time_signature_confidence?: Number;
};