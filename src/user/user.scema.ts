import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

@Schema({ timestamps: true })
export class User {
  @Prop({
    type: String,
    required: true,
    minlength: [3, 'Name must be at least 3 characters long'],
    maxlength: [30, 'Name must be at most 30 characters long'],
  })
  name: string;
  @Prop({
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please fill a valid email address',
    ],
  })
  email: string;
  @Prop({
    type: String,
    required: true,
    select: false,
    minlength: [6, 'Password must be at least 6 characters long'],
    maxlength: [20, 'Password must be at most 20 characters long'],
  })
  password: string;
  @Prop({
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;
  @Prop({
    type: String,
    required: false,
  })
  avatar?: string;
  @Prop({ type: Date })
  dateOfBirth?: Date;
  @Prop({
    type: String,
    required: false,
    match: [/^\+?[1-9]\d{1,14}$/, 'Invalid phone number'],
  })
  phoneNumber?: string;
  @Prop({
    type: {
      city: String,
      street: String,
      country: String,
    },
  })
  address?: {
    city: string;
    street: string;
    country: string;
  };
  @Prop({
    type: Boolean,
    default: true,
  })
  isActive: boolean;
  @Prop({
    type: String,
    required: false,
    expires: '10m',
  })
  verificationCode?: string;
  @Prop({
    enum: Gender,
    default: Gender.OTHER,
  })
  gender: Gender;
}

export const UserSchema = SchemaFactory.createForClass(User);
