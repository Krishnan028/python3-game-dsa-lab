import { LabModule } from '../types/lab';
import { coffeeModule } from './coffeeLab';
import { monsterModule } from './monsterLab';
import { gridModule } from './gridLab';
import { gigsModule } from './gigsLab';
import { constraintsModule } from './constraintsLab';

export const LAB_MODULES: LabModule[] = [
  coffeeModule,
  monsterModule,
  gridModule,
  gigsModule,
  constraintsModule
];

export const ALL_PROBLEMS = LAB_MODULES.flatMap((m) => m.problems);
