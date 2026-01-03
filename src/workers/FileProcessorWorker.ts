import { Job, Worker } from "bullmq";
import { JobData } from "../jobs/types.ts";
import { ProcessorRegistry } from "../processors/processor-registry.ts";
import path from "node:path";
import { open } from "node:fs/promises";
import { connectRedis, getConnection } from "../redis.ts";
import { getLogger } from "../o11y/logger.ts";
import { Logger } from "winston";

await connectRedis();

class FileProcessorWorker {
  private worker: Worker;
  private logger: Logger;

  constructor() {
    this.worker = new Worker("file-processor", (job) => this.processJob(job), {
      connection: getConnection(),
    });
    this.logger = getLogger("file-processor-worker");
  }

  private async processJob(job: Job<JobData>) {
    const { data } = job;
    data.status = "PROCESSING";
    job.updateData(data);

    try {
      const ctor = ProcessorRegistry.resolve(job.data.targetProcessor);
      if (!ctor) {
        return;
      }

      this.logger.info("Processing new job", { id: job.id });

      const processor = new ctor(job.data.processorAttributes);
      const file = path.resolve("/tmp", job.data.fileName);
      const openedFile = await open(file);
      const processedContent: Array<unknown> = [];

      let lineNo = 0;
      for await (const line of openedFile.readLines()) {
        lineNo++;
        if (typeof line !== "string" || line.length === 0) {
          this.logger.warn("empty line found, skipping", {
            jobId: job.id,
            lineNumber: lineNo,
          });
          continue;
        }

        processedContent.push(processor.process(line));
      }

      this.logger.info("Job processed", { id: job.id });
      data.status = "COMPLETED";
      job.updateData(data);
    } catch (error) {
      data.status = "FAILED";
      job.updateData(data);
      this.logger.error("Job failed", { error, id: job.id });
    }
  }
}

export default new FileProcessorWorker();
