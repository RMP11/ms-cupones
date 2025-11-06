import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './modules/prisma/prisma.module';
import { CuponesModule } from './modules/cupones/cupones.module';

@Module({
  imports: [PrismaModule, CuponesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
