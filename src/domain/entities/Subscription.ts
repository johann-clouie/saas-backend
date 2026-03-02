import { v4 as uuidv4 } from 'uuid';

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}

export class Subscription {
  private id: string;
  private userId: string;
  private plan: string;
  private status: SubscriptionStatus;
  private startDate: Date;
  private endDate: Date;
  private renewalDate: Date | null;
  private createdAt: Date;
  private updatedAt: Date;

  constructor(
    userId: string,
    plan: string,
    startDate: Date,
    endDate: Date
  ) {
    this.id = uuidv4();
    this.userId = userId;
    this.plan = plan;
    this.status = SubscriptionStatus.ACTIVE;
    this.startDate = startDate;
    this.endDate = endDate;
    this.renewalDate = null;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  getId(): string {
    return this.id;
  }

  getUserId(): string {
    return this.userId;
  }

  getPlan(): string {
    return this.plan;
  }

  getStatus(): SubscriptionStatus {
    return this.status;
  }

  getStartDate(): Date {
    return this.startDate;
  }

  getEndDate(): Date {
    return this.endDate;
  }

  getRenewalDate(): Date | null {
    return this.renewalDate;
  }

  isActive(): boolean {
    return this.status === SubscriptionStatus.ACTIVE && this.endDate > new Date();
  }

  renewSubscription(newEndDate: Date): void {
    this.endDate = newEndDate;
    this.renewalDate = new Date();
    this.status = SubscriptionStatus.ACTIVE;
    this.updatedAt = new Date();
  }

  cancelSubscription(): void {
    this.status = SubscriptionStatus.CANCELLED;
    this.updatedAt = new Date();
  }

  expireSubscription(): void {
    this.status = SubscriptionStatus.EXPIRED;
    this.updatedAt = new Date();
  }

  setId(id: string): void {
    this.id = id;
  }

  setCreatedAt(date: Date): void {
    this.createdAt = date;
  }

  setUpdatedAt(date: Date): void {
    this.updatedAt = date;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }
}
