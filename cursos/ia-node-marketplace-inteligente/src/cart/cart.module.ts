import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { PostgresService } from 'src/shared/postgres.service';
import { CartService } from './cart.service';

@Module({
  imports: [],
  controllers: [CartController],
  providers: [CartService, PostgresService],
  exports: [],
})
export class CartModule {}
