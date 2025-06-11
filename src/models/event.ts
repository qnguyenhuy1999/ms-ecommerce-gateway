interface IEventReceiveCommunicationService {
  correlationId: string;
  type: string;
  data: object;
  timestamp?: Date;
  reply_to?: string;
  error?: string;
}

export { IEventReceiveCommunicationService };
