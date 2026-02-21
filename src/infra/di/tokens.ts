export const TOKENS = {
  // Use Cases
  SignInUseCase: Symbol('SignInUseCase'),
  SignUpUseCase: Symbol('SignUpUseCase'),
  CreateLeadUseCase: Symbol('CreateLeadUseCase'),
  UpdateLeadUseCase: Symbol('UpdateLeadUseCase'),
  ListLeadsUseCase: Symbol('ListLeadsUseCase'),
  ListOrgUsersUseCase: Symbol('ListOrgUsersUseCase'),
  ListUserOrgsUseCase: Symbol('ListUserOrgsUseCase'),
  DeleteLeadUseCase: Symbol('DeleteLeadUseCase'),

  // Repositories
  UserRepository: Symbol('UserRepository'),
  LeadRepository: Symbol('LeadRepository'),
  OrganizationRepository: Symbol('OrganizationRepository'),

  // Services
  HashService: Symbol('HashService'),
};