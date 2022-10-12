// import { typeOrmConfig } from './typeorm.config';
// export = typeOrmConfig;

import { DataSource } from 'typeorm';

export const typeOrmConfig = new DataSource({
  type: 'postgres',
  host: 'ella.db.elephantsql.com',
  port: 5432,
  username: 'ssxnhuvu',
  password: 'Pf7Cpc8k1bpJH4P9NgGHeCjjnxGY2Thh',
  database: 'ssxnhuvu',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
  logging: true,
  synchronize: true,
});
