import { EachMessagePayload, Kafka } from "kafkajs";

import { thirdPartyConfig } from "@/config";

const client = new Kafka({ brokers: thirdPartyConfig.KAFKA.brokers });
const producer = client.producer();
const consumer = client.consumer({ groupId: "my-group" });

async function startKafka(onMessage: (event: any) => Promise<void>) {
  await producer.connect();
  await consumer.connect();
  await consumer.subscribe({ topic: thirdPartyConfig.KAFKA.topic, fromBeginning: true });
  consumer.run({
    eachMessage: async ({ message }: EachMessagePayload) => {
      if (message.value) {
        const event = JSON.parse(message.value.toString());
        console.log("Kafka event:", event);
        await onMessage(event);
      }
    },
  });
}

async function publishEvent(event: any) {
  await producer.send({
    topic: thirdPartyConfig.KAFKA.topic,
    messages: [{ value: JSON.stringify(event) }],
  });
}

export { publishEvent, startKafka };
