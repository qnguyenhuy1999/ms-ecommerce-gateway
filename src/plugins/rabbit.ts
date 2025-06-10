import amqp from "amqplib";

import { thirdPartyConfig } from "@/config";

let channel: amqp.Channel;

async function startRabbit() {
  const conn = await amqp.connect(thirdPartyConfig.RABBIT.url);
  channel = await conn.createChannel();
  await channel.assertQueue(thirdPartyConfig.RABBIT.queue, { durable: true });
}

async function sendTask(task: any) {
  channel.sendToQueue(thirdPartyConfig.RABBIT.queue, Buffer.from(JSON.stringify(task)), { persistent: true });
}

export { sendTask, startRabbit };
