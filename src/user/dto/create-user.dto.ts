import {
  IsDate,
  IsEmail,
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Gender, UserRole } from '../user.scema';
import { AddressDto } from './AddressDto';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsString({ message: 'Name must be a string' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  @MaxLength(30, { message: 'Name must be at most 30 characters long' })
  name: string;
  @IsString({ message: 'Email must be a string' })
  @MaxLength(50, { message: 'Email must be at most 50 characters long' })
  @IsEmail({}, { message: 'Please fill a valid email address' })
  email: string;
  @IsString({ message: 'Password must be a string' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @MaxLength(20, { message: 'Password must be at most 20 characters long' })
  password: string;
  @IsOptional()
  @IsEnum(UserRole, { message: 'Role must be user or admin' })
  role?: UserRole;
  @IsUrl({}, { message: 'Avatar must be a valid URL' })
  @IsOptional()
  avatar?: string;
  @IsOptional()
  @Type(() => Date)
  @IsDate({ message: 'dateOfBirth must be a valid date' })
  dateOfBirth?: Date;
  @IsPhoneNumber('EG', { message: 'Invalid phone number' })
  @IsOptional()
  phoneNumber?: string;
  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  address?: AddressDto;
  @IsEnum(Gender, { message: 'Gender must be male, female, or other' })
  gender?: Gender;
}
