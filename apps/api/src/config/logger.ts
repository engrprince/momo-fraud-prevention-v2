type LogMetadata = Record<string, unknown>;

function write(level: "info" | "warn" | "error", message: string, metadata: LogMetadata = {}) {
  const payload = {
    level,
    message,
    metadata,
    timestamp: new Date().toISOString(),
    service: "api"
  };
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

export const logger = {
  info: (message: string, metadata?: LogMetadata) => write("info", message, metadata),
  warn: (message: string, metadata?: LogMetadata) => write("warn", message, metadata),
  error: (message: string, metadata?: LogMetadata) => write("error", message, metadata)
};
