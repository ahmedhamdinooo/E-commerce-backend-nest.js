import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserRole } from './user.scema';
import { isValidObjectId, Model } from 'mongoose';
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
    return this.userModel.find().select('-password -__v');
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user id');
    }
    const user = await this.userModel.findById(id).select('-password -__v');
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<{
    success: boolean;
    statusCode: number;
    message: string;
    data: any;
  }> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user id');
    }
    const existingUser = await this.userModel
      .findById(id)
      .select('-password -__v');
    if (!existingUser) {
      throw new NotFoundException('User not found');
    }
    let user = {
      ...updateUserDto,
    };

    if (updateUserDto.password) {
      const password: string = await bcrypt.hash(updateUserDto.password, 10);
      user = { ...user, password };
    }
    return {
      success: true,
      statusCode: 200,
      message: `user updated successfully`,
      data: await this.userModel
        .findByIdAndUpdate(id, user, { new: true })
        .select('-password -__v'),
    };
  }

  async remove(id: string): Promise<void> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user id');
    }
    const user = await this.userModel.findByIdAndDelete(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
  }
}
