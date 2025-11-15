import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class AdvancedSearchDto {
  @ApiPropertyOptional({
    description: 'Buscar por nombre real o alias del héroe',
    example: 'Superman',
    required: false,
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por equipo',
    example: 'Liga de la Justicia',
    required: false,
  })
  @IsString()
  @IsOptional()
  team?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por categoría',
    example: 'Hero',
    enum: ['Hero', 'Villain'],
    required: false,
  })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por universo',
    example: 'DC',
    enum: ['DC', 'Marvel'],
    required: false,
  })
  @IsString()
  @IsOptional()
  universe?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por estado',
    example: 'Active',
    enum: ['Active', 'Deceased', 'Inactive'],
    required: false,
  })
  @IsString()
  @IsOptional()
  status?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por nivel de fuerza mínimo',
    minimum: 1,
    maximum: 10,
    example: 8,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  strength?: number;
}
