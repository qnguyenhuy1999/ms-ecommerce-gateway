import { indexEvent } from "./elastic";
import { sendTask } from "./rabbit";
import { cacheSet } from "./redis";

import { IEventReceiveCommunicationService } from "@models";

async function processEvent(event: IEventReceiveCommunicationService) {
  await indexEvent(event);
  await cacheSet(`event:${event.correlationId}`, event, 30);
  await sendTask({ type: "process", payload: event });

  // const { type, data, correlationId } = event;
  const { type } = event;

  // const eventData = {
  //   ...data,
  //   correlationId: data?.correlationId || correlationId,
  // };

  switch (type) {
    default: {
      console.log(`Received event: ${event.correlationId || "unknown"} of type: ${type}`);
      break;
    }
  }
}

export { processEvent };
