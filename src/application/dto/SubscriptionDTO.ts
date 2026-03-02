export class CreateSubscriptionDTO {
  userId: string;
  plan: string;
  startDate: Date;
  endDate: Date;

  constructor(userId: string, plan: string, startDate: Date, endDate: Date) {
    this.userId = userId;
    this.plan = plan;
    this.startDate = startDate;
    this.endDate = endDate;
  }
}

export class SubscriptionResponseDTO {
  id: string;
  userId: string;
  plan: string;
  status: string;
  startDate: Date;
  endDate: Date;
  renewalDate: Date | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    userId: string,
    plan: string,
    status: string,
    startDate: Date,
    endDate: Date,
    renewalDate: Date | null,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id;
    this.userId = userId;
    this.plan = plan;
    this.status = status;
    this.startDate = startDate;
    this.endDate = endDate;
    this.renewalDate = renewalDate;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
