import { EachMessagePayload, Kafka, logLevel } from "kafkajs";

import { thirdPartyConfig } from "@config";

const kafka = new Kafka({ clientId: "my-app", brokers: thirdPartyConfig.KAFKA.brokers, logLevel: logLevel.INFO });

const producer = kafka.producer();
const consumer = kafka.consumer({
  groupId: "my-group",
  sessionTimeout: 30000, // default is 10000ms
  heartbeatInterval: 3000, // default is 3000ms
  maxWaitTimeInMs: 5000, // default is 5000ms
  retry: {
    initialRetryTime: 100,
    retries: 5,
  },
});

async function createKafkaTopic(topic: string, numPartitions = 1, replicationFactor = 1) {
  const admin = kafka.admin();
  await admin.connect();

  const existing = await admin.listTopics();
  if (existing.includes(topic)) {
    // console.log(`Kafka topic "${topic}" already exists.`);
  } else {
    // console.log(`Creating Kafka topic "${topic}"...`);
    await admin.createTopics({
      topics: [
        {
          topic,
          numPartitions,
          replicationFactor,
        },
      ],
    });
    // console.log(`Topic "${topic}" created.`);
  }

  await admin.disconnect();
}

async function startKafka(onMessage: (event: any) => Promise<void>) {
  await producer.connect();
  await consumer.connect();
  await consumer.subscribe({ topic: thirdPartyConfig.KAFKA.topic, fromBeginning: true });
  consumer.run({
    eachMessage: async ({ message }: EachMessagePayload) => {
      setImmediate(async () => {
        try {
          if (message.value) {
            const event = JSON.parse(message.value.toString());
            console.log("Kafka event:", event);
            await onMessage(event);
          }
        } catch (e) {
          console.error("Kafka handler error:", e);
        }
      });
    },
  });
}

async function publishEvent(event: any) {
  await producer.send({
    topic: thirdPartyConfig.KAFKA.topic,
    messages: [{ value: JSON.stringify(event) }],
  });
}

export { createKafkaTopic, publishEvent, startKafka };
