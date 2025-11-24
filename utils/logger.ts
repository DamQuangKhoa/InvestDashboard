import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface LogData {
  method: string;
  path: string;
  statusCode: number;
  duration: number;
  userId?: string;
  error?: string;
}

function formatLogMessage(data: LogData): string {
  const parts = [
    `[${new Date().toISOString()}]`,
    `${data.method} ${data.path}`,
    `→ ${data.statusCode}`,
    `${data.duration}ms`,
  ];

  if (data.userId) {
    parts.push(`user:${data.userId}`);
  }

  if (data.error) {
    parts.push(`error:${data.error}`);
  }

  return parts.join(" ");
}

function getLogLevel(statusCode: number): "info" | "warn" | "error" {
  if (statusCode >= 500) return "error";
  if (statusCode >= 400) return "warn";
  return "info";
}

export function withLogging(
  handler: (request: NextRequest) => Promise<NextResponse>
) {
  return async function loggingHandler(request: NextRequest) {
    const startTime = Date.now();
    const method = request.method;
    const path = new URL(request.url).pathname;

    try {
      const response = await handler(request);
      const duration = Date.now() - startTime;
      const statusCode = response.status;

      const logData: LogData = {
        method,
        path,
        statusCode,
        duration,
      };

      const logMessage = formatLogMessage(logData);
      const logLevel = getLogLevel(statusCode);

      if (logLevel === "error") {
        console.error(logMessage);
      } else if (logLevel === "warn") {
        console.warn(logMessage);
      } else {
        console.log(logMessage);
      }

      return response;
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : "Unknown error";

      console.error(
        formatLogMessage({
          method,
          path,
          statusCode: 500,
          duration,
          error: errorMessage,
        })
      );

      throw error;
    }
  };
}
