import { Injectable } from '@nestjs/common';

import { log } from 'src/infra/logger';

@Injectable()
export class UserService {
  list(): Array<{ name: string; email: string }> {
    log.info ('Buscando usuários...');

    return [
      { name: 'John Doe', email: 'john.doe@example.com' },
      { name: 'Jane Smith', email: 'jane.smith@example.com' },
    ];
  }
}
