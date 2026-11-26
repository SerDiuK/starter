import { connect, localConnection } from "./connect";

export const db = connect(localConnection);
