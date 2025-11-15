import { ApiProperty } from '@nestjs/swagger';

export class Hero {
  @ApiProperty({ description: 'ID único del héroe', example: '1' })
  id: string;

  @ApiProperty({ description: 'Nombre real del héroe', example: 'Clark Kent' })
  name: string;

  @ApiProperty({
    description: 'Slug único para URL-friendly identifier',
    example: 'clark-kent',
  })
  slug: string;

  @ApiProperty({
    description: 'Alias o nombre de superhéroe',
    example: 'Superman',
  })
  alias: string;

  @ApiProperty({
    description: 'Lista de poderes del héroe',
    example: ['Súper fuerza', 'Vuelo', 'Visión de calor'],
  })
  powers: string[];

  @ApiProperty({
    description: 'Descripción detallada del héroe',
    example:
      'El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.',
  })
  description: string;

  @ApiProperty({
    description: 'Nivel de fuerza (1-10)',
    minimum: 1,
    maximum: 10,
    example: 10,
  })
  strength: number;

  @ApiProperty({
    description: 'Nivel de inteligencia (1-10)',
    minimum: 1,
    maximum: 10,
    example: 8,
  })
  intelligence: number;

  @ApiProperty({
    description: 'Nivel de velocidad (1-10)',
    minimum: 1,
    maximum: 10,
    example: 9,
  })
  speed: number;

  @ApiProperty({
    description: 'Nivel de durabilidad (1-10)',
    minimum: 1,
    maximum: 10,
    example: 10,
  })
  durability: number;

  @ApiProperty({
    description: 'Equipo al que pertenece',
    example: 'Liga de la Justicia',
  })
  team: string;

  @ApiProperty({
    description: 'Nombre del archivo de imagen',
    example: '1.jpeg',
  })
  image: string;

  @ApiProperty({ description: 'Año de primera aparición', example: '1938' })
  firstAppearance: string;

  @ApiProperty({
    description: 'Estado actual del héroe',
    example: 'Active',
    enum: ['Active', 'Deceased', 'Inactive'],
  })
  status: string;

  @ApiProperty({
    description: 'Categoría del personaje',
    example: 'Hero',
    enum: ['Hero', 'Villain'],
  })
  category: string;

  @ApiProperty({
    description: 'Universo al que pertenece',
    example: 'DC',
    enum: ['DC', 'Marvel'],
  })
  universe: string;
}
