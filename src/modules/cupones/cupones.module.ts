import { Module } from '@nestjs/common';
import { CuponesService } from './cupones.service';
import { CuponesController } from './cupones.controller';
import { MsCuponesController } from './ms-cupones.controller';

@Module({
  controllers: [CuponesController, MsCuponesController],
  providers: [CuponesService],
})
export class CuponesModule {}
