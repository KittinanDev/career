import { IsEmail, IsNotEmpty, Length } from 'class-validator';

export class CreateLeadDto {
  @IsNotEmpty()
  @Length(2, 80)
  name!: string;

  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @Length(5, 500)
  message!: string;
}
