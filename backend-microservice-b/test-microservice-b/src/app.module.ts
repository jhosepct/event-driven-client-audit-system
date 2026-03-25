import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ValidationModule } from './validation/validation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ValidationModule,
  ],
})
export class AppModule {}