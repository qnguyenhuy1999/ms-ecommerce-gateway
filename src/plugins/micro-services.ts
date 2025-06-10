import { ensureIndex } from "./elastic";
import { publishEvent, startKafka } from "./kafka";
import { processEvent } from "./processor";
import { startRabbit } from "./rabbit";

async function main() {
  // 1) initialize backends
  await Promise.all([startKafka(processEvent), ensureIndex(), startRabbit()]);

  // 2) handle each incoming Kafka message
  //    (in kafka.js consumer’s eachMessage callback)
  //    imagine it calls this processEvent()
}

// Example: publish a test event every 5s
setInterval(() => {
  const evt = { id: Date.now().toString(), message: "hello world", ts: new Date() };
  publishEvent(evt);
}, 5000);

export { main, processEvent };
