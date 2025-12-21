/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserRole } from './user.scema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async create(createUserDto: CreateUserDto) {
    const isEmailExist = await this.userModel.findOne({
      email: createUserDto.email,
    });
    if (isEmailExist) {
      throw new BadRequestException('Email already exists');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const password: string = await bcrypt.hash(createUserDto.password, 10);

    const createdUser = await this.userModel.create({
      ...createUserDto,
      password,
      role: createUserDto.role ?? UserRole.USER,
    });
    const user = createdUser.toObject();
    return {
      success: true,
      statusCode: 201,
      message: 'User created successfully',
      data: user,
    };
  }

  findAll() {
    return this.userModel.find().exec();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
