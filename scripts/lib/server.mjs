// Running the production build for a script and waiting until it answers.
import { setTimeout as delay } from "node:timers/promises";

import { startServer } from "../serve.mjs";

const SERVER_START_TIMEOUT_MS = 30_000;
const POLL_INTERVAL_MS = 250;

// anything answering there, even with an error
const answers = (url) =>
    fetch(url).then(
        () => true,
        () => false,
    );

const isUp = (url) =>
    fetch(url).then(
        (response) => response.ok,
        () => false,
    );

const waitForServer = async (baseUrl) => {
    const deadline = Date.now() + SERVER_START_TIMEOUT_MS;

    while (!(await isUp(`${baseUrl}/health`))) {
        if (Date.now() > deadline) {
            throw new Error(`The server did not answer on ${baseUrl}.`);
        }

        await delay(POLL_INTERVAL_MS);
    }
};

// serves the last build on the port while the work runs, then stops it
export const withServer = async (port, work) => {
    const baseUrl = `http://localhost:${port}`;

    // another server there would answer instead of this build
    if (await answers(baseUrl)) {
        throw new Error(
            `Port ${port} is taken: stop the server running there.`,
        );
    }

    const server = startServer({ port });

    try {
        await waitForServer(baseUrl);

        return await work(baseUrl);
    } finally {
        server.kill();
    }
};
