import { Controller, Get, Post, Body, Patch, Param, Delete, Logger } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleEnum } from '../../../common/enums/rol.enum';
import { RolesAddDto } from '../dto/roles-add.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags('Users')
@ApiBearerAuth()

@Controller('users')
export class UsersController {
  private readonly logger = new Logger(UsersController.name);

  constructor(private readonly usersService: UsersService) {}

  @Get()

  @Roles(RoleEnum.ADMIN)

  @ApiOperation({
    summary: 'Get all users',
    description:
      'Returns a list of all registered users.',
  })

  @ApiResponse({
    status: 200,
    description:
      'List of all users',
  })

  @ApiResponse({
    status: 403,
    description:
      'Forbidden - You do not have permission to access this resource',
  })
  find() {
    return this.usersService.findAll();
  }
@Roles(RoleEnum.ADMIN)

  @Get(':email')

  @ApiOperation({
    summary: 'Get user by email',
    description:
      'Returns a user using their email address.',
  })

  @ApiParam({
    name: 'email',
    example: 'user@gmail.com',
    description: 'User email',
  })

  @ApiResponse({
    status: 200,
    description:
      'User found',
  })

  @ApiResponse({
    status: 404,
    description:
      'User not found',
  })

  @ApiResponse({
    status: 403,
    description:
      'Forbidden - You do not have permission to access this resource',
  })

  findOne(@Param('email') email: string) {
    return this.usersService.findOne(email);
  }

  @Roles(RoleEnum.ADMIN)

  @Patch(':id')

  @ApiOperation({
    summary: 'Update user',
    description:
      'Updates an existing user.',
  })

  @ApiParam({
    name: 'id',
    example: 1,
    description: 'User ID',
  })

  @ApiBody({
    type: UpdateUserDto,
    description:
      'Data required to update the user',
  })

  @ApiResponse({
    status: 200,
    description:
      'User updated successfully',
  })

  @ApiResponse({
    status: 404,
    description:
      'User not found',
  })

  @ApiResponse({
    status: 403,
    description:
      'Forbidden - You do not have permission to access this resource',
  })

  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Roles(RoleEnum.ADMIN)

  @Post('rolesAsignados')

  @ApiOperation({
    summary: 'Assign roles to user',
    description:
      'Assigns one or multiple roles to a user.',
  })

  @ApiBody({
    type: RolesAddDto,
    description:
      'Data required to assign roles',
  })

  @ApiResponse({
    status: 200,
    description:
      'Roles assigned successfully',
  })

  @ApiResponse({
    status: 404,
    description:
      'User not found',
  })

  @ApiResponse({
    status: 403,
    description:
      'Forbidden - You do not have permission to access this resource',
  })

  async assignRolesToUser(@Body() rolesAddDto: RolesAddDto) {
    const result = await this.usersService.roles(rolesAddDto);
    this.logger.log(`Roles assigned to user ${rolesAddDto.userid}`);
    return result;
  }
}
