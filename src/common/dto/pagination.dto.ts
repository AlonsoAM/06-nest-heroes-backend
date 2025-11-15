import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({
    description: 'Número máximo de elementos por página',
    minimum: 1,
    maximum: 100,
    default: 6,
    example: 6
  })
  @IsNumber()
  @IsOptional()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Número de elementos a saltar (para paginación)',
    minimum: 0,
    default: 0,
    example: 0
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  offset?: number;

  @ApiPropertyOptional({
    description: 'Filtrar por categoría',
    enum: ['Hero', 'Villain', 'all'],
    default: 'all',
    example: 'Hero'
  })
  @IsOptional()
  @IsString()
  category?: string;
}
