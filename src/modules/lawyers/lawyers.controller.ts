import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LawyersService } from './lawyers.service';
import { MatchLawyersDto } from './dto/match-lawyers.dto';

@ApiTags('lawyers')
@Controller('match-lawyers')
export class LawyersController {
  constructor(private readonly lawyersService: LawyersService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Match lawyers by brief' })
  @ApiResponse({ status: 200, description: 'List of matched lawyers (max 5)' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async matchLawyers(@Body() dto: MatchLawyersDto) {
    const lawyers = await this.lawyersService.matchLawyers(dto);

    return {
      data: lawyers.map((lawyer) => ({
        id: lawyer.id,
        name: lawyer.name,
        rating: lawyer.rating,
        city: lawyer.city,
        specializations: lawyer.categories.map((c) => c.name),
      })),
      total: lawyers.length,
    };
  }
}
