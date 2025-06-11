import { ensureIndex } from "./elastic";
import { createKafkaTopic, publishEvent, startKafka } from "./kafka";
import { processEvent } from "./processor";
import { startRabbit } from "./rabbit";

import { thirdPartyConfig } from "@config";

async function main() {
  try {
    // 1) initialize backends - ensure RabbitMQ and Elasticsearch are ready before Kafka
    await createKafkaTopic(thirdPartyConfig.KAFKA.topic);

    // Initialize RabbitMQ and Elasticsearch first
    await Promise.all([ensureIndex(), startRabbit()]);
    // console.log("RabbitMQ and Elasticsearch initialized");

    // Then start Kafka (which will start consuming and processing events)
    await startKafka(processEvent);
    // console.log("Kafka initialized and consuming events");

    // console.log("All microservices initialized successfully");
  } catch (error) {
    console.error("Failed to initialize microservices:", error);
    throw error;
  }

  // 2) handle each incoming Kafka message
  //    (in kafka.js consumer's eachMessage callback)
  //    imagine it calls this processEvent()
}

// Example: publish a test event every 5s
setInterval(() => {
  const evt = { id: Date.now().toString(), message: "hello world", ts: new Date() };
  publishEvent(evt);
}, 5000);

export { main, processEvent };
