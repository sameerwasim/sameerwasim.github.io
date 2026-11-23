import { Maybe, Tuple } from '../types';
import { Stack } from './stack';

export enum ActivityStatus {
  active = 'active',
  semiActive = 'semi-active',
  inactive = 'inactive',
}

export type Deployment = {
  web?: string;
  android?: string;
  ios?: string;
};

export interface SubProject {
  title: string;
  description: string;
  repository?: Maybe<string>;
  deployment: Deployment;
}

export const defaultDimensions: Tuple<number> = [450, 220];

export interface Project {
  title: string;
  slug: string;
  website: string;
  banner?: string;
  description?: string;
  shortDescription: string;
  repository?: Maybe<string>;
  stack: Stack[];
  responsibilities?: string[];
  dimensions?: Tuple<number>; // Tuple of [height, width]
  screenshots?: string[];
  deployment?: Deployment;
  subProjects?: SubProject[];
  status: ActivityStatus;
}

export const projects: Project[] = [
  {
    title: 'SheetJP',
    slug: 'sheetjp',
    website: 'https://sheetjp.com',
    shortDescription:
      'Verify a Japanese auction sheet by chassis number. $10 when a strong match exists, nothing charged on an instant miss. See the original grade, mileage, and damage map before you buy.',
    stack: [Stack.nextjs, Stack.react],
    deployment: {
      web: 'https://sheetjp.com',
    },
    status: ActivityStatus.active,
  },
];
