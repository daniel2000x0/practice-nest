import { Module } from '@nestjs/common';
import { UsersRolesService } from './service/users-roles.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersRole } from './entities/users-role.entity';

@Module({
  imports:[ TypeOrmModule.forFeature([UsersRole]),],
  providers: [UsersRolesService],
})
export class UsersRolesModule {}
