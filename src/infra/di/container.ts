import 'reflect-metadata';

import {
  registerAuthModule,
  registerLeadsModule,
  registerOrganizationsModule,
  registerRepositoriesModule,
  registerServicesModule,
} from './modules/index.js';

registerRepositoriesModule();
registerServicesModule();
registerAuthModule();
registerLeadsModule();
registerOrganizationsModule();