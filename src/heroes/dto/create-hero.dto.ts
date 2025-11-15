import { IsNotEmpty, IsString, IsArray, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateHeroDto {
  @ApiProperty({ description: 'Nombre real del héroe', example: 'Clark Kent' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Slug único para URL-friendly identifier',
    example: 'clark-kent',
  })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    description: 'Alias o nombre de superhéroe',
    example: 'Superman',
  })
  @IsNotEmpty()
  @IsString()
  alias: string;

  @ApiProperty({
    description: 'Lista de poderes del héroe',
    example: ['Súper fuerza', 'Vuelo', 'Visión de calor'],
  })
  @IsArray()
  @IsString({ each: true })
  powers: string[];

  @ApiProperty({
    description: 'Descripción detallada del héroe',
    example:
      'El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Nivel de fuerza (1-10)',
    minimum: 1,
    maximum: 10,
    example: 10,
  })
  @IsNumber()
  strength: number;

  @ApiProperty({
    description: 'Nivel de inteligencia (1-10)',
    minimum: 1,
    maximum: 10,
    example: 8,
  })
  @IsNumber()
  intelligence: number;

  @ApiProperty({
    description: 'Nivel de velocidad (1-10)',
    minimum: 1,
    maximum: 10,
    example: 9,
  })
  @IsNumber()
  speed: number;

  @ApiProperty({
    description: 'Nivel de durabilidad (1-10)',
    minimum: 1,
    maximum: 10,
    example: 10,
  })
  @IsNumber()
  durability: number;

  @ApiProperty({
    description: 'Equipo al que pertenece',
    example: 'Liga de la Justicia',
  })
  @IsNotEmpty()
  @IsString()
  team: string;

  @ApiProperty({
    description: 'Nombre del archivo de imagen',
    example: '1.jpeg',
  })
  @IsNotEmpty()
  @IsString()
  image: string;

  @ApiProperty({ description: 'Año de primera aparición', example: '1938' })
  @IsNotEmpty()
  @IsString()
  firstAppearance: string;

  @ApiProperty({
    description: 'Estado actual del héroe',
    example: 'Active',
    enum: ['Active', 'Deceased', 'Inactive'],
  })
  @IsNotEmpty()
  @IsString()
  status: string;

  @ApiProperty({
    description: 'Categoría del personaje',
    example: 'Hero',
    enum: ['Hero', 'Villain'],
  })
  @IsNotEmpty()
  @IsString()
  category: string;

  @ApiProperty({
    description: 'Universo al que pertenece',
    example: 'DC',
    enum: ['DC', 'Marvel'],
  })
  @IsNotEmpty()
  @IsString()
  universe: string;
}
