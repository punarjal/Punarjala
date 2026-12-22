import cluster from "node:cluster";
import os from "node:os";
import { startServer } from "./index.js";

const PORT = Number(process.env.PORT) || 3000;
const WORKER_COUNT = Number(process.env.CLUSTER_WORKERS) || os.availableParallelism();

if (cluster.isPrimary) {
  console.log(
    `[Cluster] Primary ${process.pid} starting ${WORKER_COUNT} workers on port ${PORT}...`
  );

  for (let i = 0; i < WORKER_COUNT; i += 1) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    if (!worker.exitedAfterDisconnect) {
      console.warn(
        `[Cluster] Worker ${worker.process.pid} exited (code=${code}, signal=${signal}). Respawning...`
      );
      cluster.fork();
    }
  });

  const shutdown = () => {
    console.log("[Cluster] Shutting down workers gracefully...");
    for (const id of Object.keys(cluster.workers)) {
      cluster.workers[id]?.disconnect();
    }
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
} else {
  startServer(PORT);
}
