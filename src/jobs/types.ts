export interface JobData {
  fileName: string;
  targetProcessor: string;
  processorAttributes: Record<string, any>;
  status: JobStatus;
}

export interface JobStatusResponse
  extends Pick<JobData, "status" | "fileName"> {
  id: string;
}

function formatJobResponse(
  { fileName, status }: JobData,
  id: string
): JobStatusResponse {
  return {
    id,
    fileName,
    status,
  };
}

export type JobStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
