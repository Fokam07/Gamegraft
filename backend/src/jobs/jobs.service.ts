import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Job, Prisma } from '@prisma/client';

const JOB_WITH_RELATIONS_INCLUDE = {
  pole: true,
  relationsAsSource: true,
  relationsAsTarget: true,
} satisfies Prisma.JobInclude;

@Injectable()
export class JobsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.job.findMany({
      include: JOB_WITH_RELATIONS_INCLUDE,
      orderBy: { title: 'asc' },
    });
  }

  async findOne(id: string) {
    const job = await this.prisma.job.findUnique({
      where: { id },
      include: JOB_WITH_RELATIONS_INCLUDE,
    });

    if (!job) {
      throw new NotFoundException(`Le métier avec l'id "${id}" est introuvable.`);
    }

    return job;
  }
}
