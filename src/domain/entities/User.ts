import { v4 as uuidv4 } from 'uuid';

export enum SubscriptionPlan {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
}

export class User {
  private id: string;
  private email: string;
  private passwordHash: string;
  private firstName: string;
  private lastName: string;
  private isActive: boolean;
  private subscriptionPlan: SubscriptionPlan;
  private createdAt: Date;
  private updatedAt: Date;

  constructor(
    email: string,
    passwordHash: string,
    firstName: string,
    lastName: string,
    subscriptionPlan: SubscriptionPlan = SubscriptionPlan.FREE
  ) {
    this.id = uuidv4();
    this.email = email;
    this.passwordHash = passwordHash;
    this.firstName = firstName;
    this.lastName = lastName;
    this.isActive = true;
    this.subscriptionPlan = subscriptionPlan;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  getId(): string {
    return this.id;
  }

  getEmail(): string {
    return this.email;
  }

  getPasswordHash(): string {
    return this.passwordHash;
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  getFirstName(): string {
    return this.firstName;
  }

  getLastName(): string {
    return this.lastName;
  }

  isUserActive(): boolean {
    return this.isActive;
  }

  activateUser(): void {
    this.isActive = true;
    this.updatedAt = new Date();
  }

  deactivateUser(): void {
    this.isActive = false;
    this.updatedAt = new Date();
  }

  getSubscriptionPlan(): SubscriptionPlan {
    return this.subscriptionPlan;
  }

  upgradeSubscription(plan: SubscriptionPlan): void {
    this.subscriptionPlan = plan;
    this.updatedAt = new Date();
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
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

  changePassword(newPasswordHash: string): void {
    this.passwordHash = newPasswordHash;
    this.updatedAt = new Date();
  }
}
