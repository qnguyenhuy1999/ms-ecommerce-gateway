type CleanupFunction = () => Promise<void>;

interface CleanupEntry {
  name: string;
  cleanup: CleanupFunction;
}

class GracefulShutdown {
  private static instance: GracefulShutdown;
  private cleanupFunctions: CleanupEntry[] = [];
  private isShuttingDown = false;

  private constructor() {
    this.setupSignalHandlers();
  }

  static getInstance(): GracefulShutdown {
    if (!GracefulShutdown.instance) {
      GracefulShutdown.instance = new GracefulShutdown();
    }
    return GracefulShutdown.instance;
  }

  private setupSignalHandlers(): void {
    // Handle various shutdown signals
    const signals = ["SIGINT", "SIGTERM", "SIGUSR2"] as const;

    signals.forEach((signal) => {
      process.on(signal, () => {
        console.log(`\n🛑 Received ${signal}, initiating graceful shutdown...`);
        this.shutdown();
      });
    });

    // Handle uncaught exceptions
    process.on("uncaughtException", (error) => {
      console.error("💥 Uncaught Exception:", error);
      this.shutdown(1);
    });

    // Handle unhandled promise rejections
    process.on("unhandledRejection", (reason, promise) => {
      console.error("💥 Unhandled Rejection at:", promise, "reason:", reason);
      this.shutdown(1);
    });
  }

  registerCleanup(cleanup: CleanupFunction, name: string): void {
    this.cleanupFunctions.push({ name, cleanup });
    console.log(`📝 Registered cleanup function: ${name}`);
  }

  private async shutdown(exitCode = 0): Promise<void> {
    if (this.isShuttingDown) {
      console.log("⏳ Shutdown already in progress...");
      return;
    }

    this.isShuttingDown = true;
    console.log("🛑 Starting graceful shutdown process...");

    try {
      // Run all cleanup functions in reverse order (LIFO)
      const cleanupPromises = this.cleanupFunctions.reverse().map(async ({ name, cleanup }) => {
        try {
          console.log(`🧹 Cleaning up: ${name}...`);
          await cleanup();
          console.log(`✅ Cleaned up: ${name}`);
        } catch (error) {
          console.error(`❌ Error cleaning up ${name}:`, error);
        }
      });

      // Wait for all cleanups to complete or timeout after 30 seconds
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Cleanup timeout")), 30000);
      });

      await Promise.race([Promise.all(cleanupPromises), timeoutPromise]);

      console.log("✅ Graceful shutdown completed");
    } catch (error) {
      console.error("❌ Error during graceful shutdown:", error);
      exitCode = 1;
    } finally {
      console.log(`👋 Gateway service exiting with code ${exitCode}`);
      process.exit(exitCode);
    }
  }

  // Method to trigger shutdown programmatically
  async triggerShutdown(): Promise<void> {
    await this.shutdown();
  }
}

export const gracefulShutdown = GracefulShutdown.getInstance();
