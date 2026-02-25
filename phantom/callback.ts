export function waitForCallback(port: number): Promise<URLSearchParams> {
    return new Promise((resolve) => {
        const server = Bun.serve({
            port,
            fetch(req) {
                const url = new URL(req.url);
                resolve(url.searchParams);

                server.stop();

                return new Response("You can return to the terminal.");
            },
        });
    });
}