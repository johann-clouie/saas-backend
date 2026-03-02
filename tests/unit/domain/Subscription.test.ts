import { Subscription, SubscriptionStatus } from '../../../src/domain/entities/Subscription';

describe('Subscription Entity', () => {
  let subscription: Subscription;
  const userId = 'test-user-id';
  const plan = 'PRO';
  const startDate = new Date('2024-01-01');
  const endDate = new Date('2024-12-31');

  beforeEach(() => {
    subscription = new Subscription(userId, plan, startDate, endDate);
  });

  describe('Subscription creation', () => {
    it('should create subscription with correct properties', () => {
      expect(subscription.getUserId()).toBe(userId);
      expect(subscription.getPlan()).toBe(plan);
      expect(subscription.getStartDate()).toEqual(startDate);
      expect(subscription.getEndDate()).toEqual(endDate);
    });

    it('should initialize with ACTIVE status', () => {
      expect(subscription.getStatus()).toBe(SubscriptionStatus.ACTIVE);
    });

    it('should have timestamps', () => {
      expect(subscription.getCreatedAt()).toBeTruthy();
      expect(subscription.getUpdatedAt()).toBeTruthy();
    });

    it('should generate unique IDs', () => {
      const sub1 = new Subscription(userId, plan, startDate, endDate);
      const sub2 = new Subscription(userId, plan, startDate, endDate);
      expect(sub1.getId()).not.toBe(sub2.getId());
    });
  });

  describe('Subscription status', () => {
    it('should be active when within date range', () => {
      expect(subscription.isActive()).toBe(true);
    });

    it('should not be active when expired', () => {
      subscription.expireSubscription();
      expect(subscription.isActive()).toBe(false);
    });

    it('should not be active when cancelled', () => {
      subscription.cancelSubscription();
      expect(subscription.isActive()).toBe(false);
    });
  });

  describe('Subscription renewal', () => {
    it('should renew subscription with new end date', () => {
      const newEndDate = new Date('2025-12-31');
      subscription.renewSubscription(newEndDate);
      expect(subscription.getEndDate()).toEqual(newEndDate);
      expect(subscription.getStatus()).toBe(SubscriptionStatus.ACTIVE);
    });

    it('should set renewal date on renewal', () => {
      const newEndDate = new Date('2025-12-31');
      subscription.renewSubscription(newEndDate);
      expect(subscription.getRenewalDate()).toBeTruthy();
    });
  });

  describe('Subscription cancellation', () => {
    it('should cancel subscription', () => {
      subscription.cancelSubscription();
      expect(subscription.getStatus()).toBe(SubscriptionStatus.CANCELLED);
    });
  });

  describe('Subscription expiration', () => {
    it('should expire subscription', () => {
      subscription.expireSubscription();
      expect(subscription.getStatus()).toBe(SubscriptionStatus.EXPIRED);
    });
  });
});
