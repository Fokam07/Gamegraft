export interface PoleDto {
  id: string;
  name: string;
  color: string;
  description: string | null;
}

export interface JobRelationDto {
  id: string;
  sourceJobId: string;
  targetJobId: string;
  label: string;
}

export interface JobDto {
  id: string;
  title: string;
  description: string;
  salary: number;
  hardSkills: string[];
  softSkills: string[];
  pole: PoleDto;
  relationsAsSource: JobRelationDto[];
  relationsAsTarget: JobRelationDto[];
}
