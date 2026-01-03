export interface JobData {
  fileName: string;
  targetProcessor: string;
  processorAtributes: Record<string, any>;
}

export type JobStatus = "PENDING" | "PROCESSING " | "COMPLETED" | "FAILED";
