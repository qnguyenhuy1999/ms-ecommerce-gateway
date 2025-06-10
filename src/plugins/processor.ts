import { indexEvent } from "./elastic";
import { sendTask } from "./rabbit";
import { cacheSet } from "./redis";

async function processEvent(event: any) {
  await indexEvent(event);
  await cacheSet(`event:${event.id}`, event, 30);
  await sendTask({ type: "process", payload: event });
  console.log(`Processed event ${event.id}`);
}

export { processEvent };
