import { createSignal } from "utils/signal";

// a modal dialog joins the top layer above everything opened before it; what must stay above listens and opens again
export const topLayer = createSignal();
