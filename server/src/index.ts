import Fastify from "fastify";
import type { Plant } from "@plant-tracker/shared";

const server = Fastify({ logger: true });

server.get("/api/health", async () => {
  return { status: "ok" };
});

server.get("/api/plants", async () => {
  const plants: Plant[] = [];
  return plants;
});

const start = async () => {
  try {
    await server.listen({ port: 3001, host: "0.0.0.0" });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
