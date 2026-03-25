import { IsString, IsEmail, IsNotEmpty, Length, Matches } from 'class-validator';

export class RegisterClientDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  @Length(8, 20)
  documentNumber: string;

  @IsString()
  @IsNotEmpty()
  auditInsertUser: string;
}