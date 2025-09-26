// Function factories with configuration
function createLogger(logLevel = "info") {
  const logLevels = {
    debug: console.debug,
    info: console.info,
    warn: console.warn,
    error: console.error,
  };

  function log(message) {
    if (
      (logLevels[logLevel] && logLevel !== "debug") ||
      (logLevel === "debug" && process.env.NODE_ENV !== "production")
    ) {
      logLevels[logLevel](message);
    }
  }

  return log;
}

const infoLogger = createLogger("info");
const errorLogger = createLogger("error");
const debugLogger = createLogger("debug"); // Only logs in non-production environment

infoLogger("Informational message");
errorLogger("Error message!");

// Debug message won't be logged unless process.env.NODE_ENV is set to something other than "production"
debugLogger("Debug message");
