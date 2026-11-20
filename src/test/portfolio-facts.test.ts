import { describe, expect, it } from 'vitest';
import { exportLimits, impactMetrics, projects } from '@/data/projects';
import { projectImages } from '@/data/images';
describe('Portfolio factual constraints', () => {
 it('preserves the original export capacity of 100 rows',()=>expect(exportLimits.originalRows).toBe(100));
 it('preserves the increased export capacity of 300 rows',()=>expect(exportLimits.capacityRows).toBe(300));
 it('caps concurrent export jobs at 3',()=>expect(exportLimits.maxConcurrentJobs).toBe(3));
 it('never persists user auth tokens for export continuation',()=>expect(exportLimits.persistAuthTokens).toBe(false));
 it('includes only the supplied impact figures',()=>expect(impactMetrics.map(m=>m.value)).toEqual([80,45,30,50,20,300,3]));
 it('includes exactly the seven supplied projects',()=>expect(projects.map(p=>p.id)).toEqual(['async-pdf','calculation','replacement','assets','banking','payments','plotza']));
 it('has an illustration for every project',()=>expect(projects.every(p=>projectImages[p.id]?.src.startsWith('/images/'))).toBe(true));
});
