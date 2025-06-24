import { EachMessagePayload, Kafka, logLevel } from "kafkajs";

import { thirdPartyConfig } from "@config";
import { IEventReceiveCommunicationService } from "@models";

const kafka = new Kafka({ clientId: thirdPartyConfig.KAFKA.clientId, brokers: thirdPartyConfig.KAFKA.brokers, logLevel: logLevel.INFO });

const producer = kafka.producer();
const consumer = kafka.consumer({
  groupId: `${thirdPartyConfig.KAFKA.clientId}-group`,
  sessionTimeout: 30000,
  heartbeatInterval: 3000,
  maxWaitTimeInMs: 10000,
  rebalanceTimeout: 60000,
  maxBytes: 1048576,
  maxBytesPerPartition: 1048576,
  allowAutoTopicCreation: false,
  retry: {
    initialRetryTime: 100,
    retries: 3,
    maxRetryTime: 30000,
    factor: 2,
    multiplier: 2,
    restartOnFailure: () => {
      return Promise.resolve(true);
    },
  },
});

async function createKafkaTopic(topic: string, numPartitions = 1, replicationFactor = 1) {
  const admin = kafka.admin();
  await admin.connect();

  const existing = await admin.listTopics();
  if (existing.includes(topic)) {
    console.log(`Kafka topic "${topic}" already exists.`);
  } else {
    console.log(`Creating Kafka topic "${topic}"...`);
    await admin.createTopics({
      topics: [
        {
          topic,
          numPartitions,
          replicationFactor,
        },
      ],
    });
  }

  await admin.disconnect();
}

async function startKafka(onMessage: (event: any) => Promise<void>) {
  try {
    await producer.connect();
    await consumer.connect();

    await consumer.subscribe({
      topic: thirdPartyConfig.KAFKA.topic,
      fromBeginning: false, // Changed to false to avoid replaying old messages
    });

    await consumer.run({
      partitionsConsumedConcurrently: 1, // Process one partition at a time for stability
      eachMessage: async ({ topic, partition, message, ...rest }: EachMessagePayload) => {
        try {
          // Call heartbeat to prevent rebalancing during long processing
          await rest.heartbeat();

          if (message.value) {
            const event = JSON.parse(message.value.toString());
            console.log(`[Kafka] Processing event from topic: ${topic}, partition: ${partition}, offset: ${message.offset}`);
            await onMessage(event);

            // Call heartbeat after processing
            await rest.heartbeat();
          }
        } catch (e) {
          console.error(`[Kafka] Message processing error for topic: ${topic}, partition: ${partition}, offset: ${message.offset}:`, e);
          // Don't throw - let Kafka handle retries
        }
      },
    });
  } catch (error) {
    console.error("[Kafka] Failed to start consumer:", error);
    throw error;
  }
}

async function publishEvent(event: IEventReceiveCommunicationService) {
  try {
    await producer.send({
      topic: thirdPartyConfig.KAFKA.topic,
      messages: [{ value: JSON.stringify(event) }],
    });
  } catch (error) {
    console.error("[Kafka] Failed to publish event:", error);
    throw error;
  }
}

async function disconnectKafka() {
  try {
    await consumer.disconnect();
    await producer.disconnect();
  } catch (error) {
    console.error("[Kafka] Error during disconnect:", error);
  }
}

export { createKafkaTopic, disconnectKafka, publishEvent, startKafka };
