import { User, SubscriptionPlan } from '../../../src/domain/entities/User';

describe('User Entity', () => {
  let user: User;

  beforeEach(() => {
    user = new User('test@example.com', 'hashedPassword', 'John', 'Doe');
  });

  describe('User creation', () => {
    it('should create a user with correct properties', () => {
      expect(user.getEmail()).toBe('test@example.com');
      expect(user.getFirstName()).toBe('John');
      expect(user.getLastName()).toBe('Doe');
      expect(user.isUserActive()).toBe(true);
      expect(user.getSubscriptionPlan()).toBe(SubscriptionPlan.FREE);
    });

    it('should generate a unique ID', () => {
      const user1 = new User('test1@example.com', 'hash1', 'Jane', 'Smith');
      const user2 = new User('test2@example.com', 'hash2', 'Bob', 'Johnson');
      expect(user1.getId()).not.toBe(user2.getId());
    });

    it('should have timestamps', () => {
      expect(user.getCreatedAt()).toBeTruthy();
      expect(user.getUpdatedAt()).toBeTruthy();
    });
  });

  describe('User deactivation', () => {
    it('should deactivate user', () => {
      user.deactivateUser();
      expect(user.isUserActive()).toBe(false);
    });

    it('should activate user', () => {
      user.deactivateUser();
      user.activateUser();
      expect(user.isUserActive()).toBe(true);
    });
  });

  describe('Subscription upgrade', () => {
    it('should upgrade subscription plan', () => {
      user.upgradeSubscription(SubscriptionPlan.PRO);
      expect(user.getSubscriptionPlan()).toBe(SubscriptionPlan.PRO);
    });

    it('should update timestamp on upgrade', () => {
      const oldUpdateTime = user.getUpdatedAt();
      user.upgradeSubscription(SubscriptionPlan.ENTERPRISE);
      expect(user.getUpdatedAt().getTime()).toBeGreaterThanOrEqual(oldUpdateTime.getTime());
    });
  });

  describe('Password change', () => {
    it('should change password hash', () => {
      const oldHash = user.getPasswordHash();
      user.changePassword('newHashedPassword');
      expect(user.getPasswordHash()).toBe('newHashedPassword');
      expect(user.getPasswordHash()).not.toBe(oldHash);
    });
  });
});
