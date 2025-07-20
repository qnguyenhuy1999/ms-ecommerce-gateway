import { IKafkaEvent } from "@models";

const onHandleKafkaEvent = (event: IKafkaEvent): void => {
  const { type, correlationId, data } = event;

  switch (type) {
    default: {
      console.log(`Received event: ${correlationId || "unknown"} of type: ${type} with data: ${JSON.stringify(data)}`);
      break;
    }
  }
};

export { onHandleKafkaEvent };
