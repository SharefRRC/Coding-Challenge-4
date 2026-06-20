import { Project } from '../models/interfaces';

let projects: Project[] = [
  { id: 1, name: 'Website Redesign', status: 'active', createdAt: '2025-01-10T10:00:00.000Z' },
  { id: 2, name: 'Mobile App v2', status: 'planning', createdAt: '2025-01-08T10:00:00.000Z' },
  { id: 3, name: 'API Migration', status: 'active', createdAt: '2025-01-05T10:00:00.000Z' },
  { id: 4, name: 'Security Audit', status: 'completed', createdAt: '2025-01-03T10:00:00.000Z' },
];

export const projectService = {
  getAllProjects: (): Project[] => projects,

  getProjectById: (id: number): Project | undefined =>
    projects.find((project) => project.id === id),

  createProject: (name: string, status: string): Project => {
    const newProject: Project = {
      id: projects.length ? Math.max(...projects.map((project) => project.id)) + 1 : 1,
      name,
      status,
      createdAt: new Date().toISOString(),
    };

    projects.push(newProject);
    return newProject;
  },

  updateProject: (
    id: number,
    updates: Partial<Pick<Project, 'name' | 'status'>>
  ): Project | undefined => {
    const project = projects.find((item) => item.id === id);

    if (!project) {
      return undefined;
    }

    if (updates.name !== undefined) {
      project.name = updates.name;
    }

    if (updates.status !== undefined) {
      project.status = updates.status;
    }

    return project;
  },

  deleteProject: (id: number): boolean => {
    const originalLength = projects.length;
    projects = projects.filter((project) => project.id !== id);
    return projects.length !== originalLength;
  },
};