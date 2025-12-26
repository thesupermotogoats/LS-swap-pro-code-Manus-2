import { drizzle } from 'drizzle-orm/mysql2';
import { engines } from './drizzle/schema.ts';

const db = drizzle(process.env.DATABASE_URL);

const lsEngines = [
  { name: 'LS1', series: 'LS', displacement: '5.7L', horsepower: 350, torque: 365, yearStart: 1997, yearEnd: 2004, specifications: JSON.stringify({ type: 'Gen III', notes: 'First LS engine, aluminum block' }) },
  { name: 'LS2', series: 'LS', displacement: '6.0L', horsepower: 400, torque: 400, yearStart: 2005, yearEnd: 2009, specifications: JSON.stringify({ type: 'Gen IV' }) },
  { name: 'LS3', series: 'LS', displacement: '6.2L', horsepower: 430, torque: 424, yearStart: 2008, yearEnd: 2017, specifications: JSON.stringify({ type: 'Gen IV' }) },
  { name: 'LS7', series: 'LS', displacement: '7.0L', horsepower: 505, torque: 470, yearStart: 2006, yearEnd: 2015, specifications: JSON.stringify({ type: 'Gen IV', notes: 'High-performance, titanium rods' }) },
  { name: 'LS9', series: 'LS', displacement: '6.2L', horsepower: 638, torque: 604, yearStart: 2009, yearEnd: 2013, specifications: JSON.stringify({ type: 'Gen IV', notes: 'Supercharged' }) },
  { name: 'LQ4', series: 'Vortec', displacement: '6.0L', horsepower: 300, torque: 360, yearStart: 1999, yearEnd: 2007, specifications: JSON.stringify({ type: 'Gen III', notes: 'Iron block truck engine' }) },
  { name: 'LQ9', series: 'Vortec', displacement: '6.0L', horsepower: 345, torque: 380, yearStart: 2002, yearEnd: 2007, specifications: JSON.stringify({ type: 'Gen III', notes: 'High-output truck engine' }) },
  { name: 'L33', series: 'Vortec', displacement: '5.3L', horsepower: 310, torque: 335, yearStart: 2005, yearEnd: 2007, specifications: JSON.stringify({ type: 'Gen IV', notes: 'Aluminum block' }) },
];

await db.insert(engines).values(lsEngines);
console.log('Seeded', lsEngines.length, 'engines');
process.exit(0);
