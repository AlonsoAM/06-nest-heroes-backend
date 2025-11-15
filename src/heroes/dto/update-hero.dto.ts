import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateHeroDto } from './create-hero.dto';

export class UpdateHeroDto extends PartialType(CreateHeroDto) {
  @ApiPropertyOptional({
    description: 'ID único del héroe (no se puede actualizar)',
    example: '1',
    readOnly: true
  })
  id?: string;

  @ApiPropertyOptional({
    description: 'Slug único para URL-friendly identifier (no se puede actualizar)',
    example: 'clark-kent',
    readOnly: true
  })
  slug?: string;
}
