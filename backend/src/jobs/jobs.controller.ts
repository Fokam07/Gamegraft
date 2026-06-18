import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  /**
   * GET /api/jobs
   * Renvoie la liste complète de tous les métiers avec leur pôle et leurs
   * relations (bidirectionnelles) pour alimenter la carte interactive.
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    return this.jobsService.findAll();
  }

  /**
   * GET /api/jobs/:id
   * Renvoie le détail complet d'un métier spécifique par son identifiant.
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    return this.jobsService.findOne(id);
  }
}
