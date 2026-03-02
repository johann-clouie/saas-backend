export class CreateUserDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;

  constructor(email: string, password: string, firstName: string, lastName: string) {
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

export class UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  isActive?: boolean;

  constructor(firstName?: string, lastName?: string, isActive?: boolean) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.isActive = isActive;
  }
}

export class UserResponseDTO {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  subscriptionPlan: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    isActive: boolean,
    subscriptionPlan: string,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
    this.isActive = isActive;
    this.subscriptionPlan = subscriptionPlan;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

export class LoginDTO {
  email: string;
  password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }
}

export class LoginResponseDTO {
  token: string;
  user: UserResponseDTO;

  constructor(token: string, user: UserResponseDTO) {
    this.token = token;
    this.user = user;
  }
}
