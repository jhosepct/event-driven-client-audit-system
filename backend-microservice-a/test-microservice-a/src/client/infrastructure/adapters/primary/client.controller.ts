import { Controller, Post, Body, HttpCode, HttpStatus, Get, Headers } from '@nestjs/common';
import { RegisterClientDto } from 'src/client/application/dtos/register-client.dto';
import { GetClientsUseCase } from 'src/client/application/use-cases/get-clients.use-case';
import { RegisterClientUseCase } from 'src/client/application/use-cases/register-client.use-case';

@Controller('clients')
export class ClientController {
  constructor(
    private readonly registerClientUseCase: RegisterClientUseCase,
    private readonly getClientsUseCase: GetClientsUseCase
  ) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() registerClientDto: RegisterClientDto, @Headers('x-simulation-delay') delay?: string) {
    // We delegate all the complex logic to our Application Layer
    const client = await this.registerClientUseCase.execute(registerClientDto, delay);

    return {
      message: 'Client registered successfully',
      data: client,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const clients = await this.getClientsUseCase.execute();

    return {
      message: 'Clients retrieved successfully',
      data: clients,
    };
  }
}