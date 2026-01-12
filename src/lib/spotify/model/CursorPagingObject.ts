import { CursorObject } from "./CursorObject";

export type CursorPagingObject = {
	href?: String;
	limit?: Number;
	next?: String;
	cursors?: CursorObject;
	total?: Number;
};