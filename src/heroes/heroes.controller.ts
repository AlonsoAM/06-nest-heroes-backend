import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { HeroesService } from './heroes.service';
import { CreateHeroDto } from './dto/create-hero.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { UpdateHeroDto } from './dto/update-hero.dto';
import { AdvancedSearchDto } from './dto/advande-search.dto';
import { Hero } from './entities/hero.entity';

@ApiTags('heroes')
@Controller('heroes')
export class HeroesController {
  constructor(private readonly heroesService: HeroesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo héroe' })
  @ApiResponse({
    status: 201,
    description: 'Héroe creado exitosamente',
    type: Hero,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() createHeroDto: CreateHeroDto) {
    return this.heroesService.create(createHeroDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener lista de héroes con paginación' })
  @ApiResponse({
    status: 200,
    description: 'Lista de héroes obtenida exitosamente',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Límite de elementos por página',
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    type: Number,
    description: 'Offset para paginación',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    type: String,
    description: 'Filtrar por categoría (Hero/Villain)',
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.heroesService.findAll(paginationDto);
  }

  @Get('/summary')
  @ApiOperation({ summary: 'Obtener resumen estadístico de héroes' })
  @ApiResponse({ status: 200, description: 'Resumen obtenido exitosamente' })
  getDashboardData() {
    return this.heroesService.getHeroSummary();
  }

  @Get('/search')
  @ApiOperation({ summary: 'Búsqueda avanzada de héroes' })
  @ApiResponse({ status: 200, description: 'Búsqueda realizada exitosamente' })
  @ApiQuery({
    name: 'name',
    required: false,
    type: String,
    description: 'Buscar por nombre o alias',
  })
  @ApiQuery({
    name: 'team',
    required: false,
    type: String,
    description: 'Filtrar por equipo',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    type: String,
    description: 'Filtrar por categoría',
  })
  @ApiQuery({
    name: 'universe',
    required: false,
    type: String,
    description: 'Filtrar por universo',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    type: String,
    description: 'Filtrar por estado',
  })
  @ApiQuery({
    name: 'strength',
    required: false,
    type: Number,
    description: 'Filtrar por fuerza mínima',
  })
  findByAdvancedSearch(
    @Query() advancedSearchDto: AdvancedSearchDto = {},
  ): Hero[] {
    return this.heroesService.findByAdvancedSearch(advancedSearchDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un héroe por ID o slug' })
  @ApiResponse({ status: 200, description: 'Héroe encontrado', type: Hero })
  @ApiResponse({ status: 404, description: 'Héroe no encontrado' })
  @ApiParam({ name: 'id', description: 'ID o slug del héroe' })
  findOne(@Param('id') id: string) {
    return this.heroesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un héroe existente' })
  @ApiResponse({
    status: 200,
    description: 'Héroe actualizado exitosamente',
    type: Hero,
  })
  @ApiResponse({ status: 404, description: 'Héroe no encontrado' })
  @ApiParam({ name: 'id', description: 'ID del héroe a actualizar' })
  update(@Param('id') id: string, @Body() updateHeroDto: UpdateHeroDto) {
    return this.heroesService.update(id, updateHeroDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un héroe' })
  @ApiResponse({ status: 200, description: 'Héroe eliminado exitosamente' })
  @ApiResponse({ status: 404, description: 'Héroe no encontrado' })
  @ApiParam({ name: 'id', description: 'ID del héroe a eliminar' })
  remove(@Param('id') id: string) {
    return this.heroesService.remove(id);
  }
}
