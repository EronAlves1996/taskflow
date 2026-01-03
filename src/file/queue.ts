import { Queue } from "bullmq";
import { connectRedis, getConnection } from "../redis.ts";
import { JobData } from "../jobs/types.ts";

await connectRedis();
const redis = getConnection();
const fileProcessorQueue = new Queue("file-processor", { connection: redis });

export async function addToQueue(jobData: JobData) {
  const { id } = await fileProcessorQueue.add("process-file", jobData);
  return id;
}
