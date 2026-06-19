import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { MembersService } from './members.service';


@ApiTags('Members')
@Controller('members')
export class MembersController {

  constructor(
    private readonly membersService: MembersService,
  ) {}


  @Get()
  @ApiOperation({
    summary: 'Get all members',
  })
  findAll() {
    return this.membersService.findAll();
  }

}