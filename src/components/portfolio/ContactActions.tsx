import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
type Config = { email: string | null; linkedin: string | null; github: string | null; resume: string | null };
export function ContactActions({ compact = false, resumeOnly = false }: { compact?: boolean; resumeOnly?: boolean }) {
 const [config, setConfig] = useState<Config | null>(null); const [missing, setMissing] = useState<string | null>(null);
 useEffect(() => { const controller = new AbortController(); fetch(`${import.meta.env.BASE_URL}portfolio-config.json`, { signal: controller.signal }).then(r => r.json()).then(setConfig).catch(() => {}); return () => controller.abort(); }, []);
 const choices = resumeOnly ? [{ key: 'resume' as const, label: 'Download Resume', icon: Download }] : [{ key: 'email' as const, label: 'Get in Touch', icon: Mail }, { key: 'linkedin' as const, label: 'LinkedIn', icon: Linkedin }, { key: 'github' as const, label: 'GitHub', icon: Github }, { key: 'resume' as const, label: 'Download Resume', icon: Download }];
 return <><div className={`contact-actions ${compact ? 'compact' : ''}`}>{choices.map(({ key, label, icon: Icon }, i) => {
  const raw = config?.[key]; const url = raw && (key === 'email' ? `mailto:${raw}` : raw);
  return url ? <Button key={key} asChild variant={i === 0 && !resumeOnly ? 'default' : 'outline'} size="lg"><a href={url} target={key === 'email' || key === 'resume' ? undefined : '_blank'} rel="noopener noreferrer" download={key === 'resume'}>{label}<Icon /></a></Button> : <Button key={key} variant={i === 0 && !resumeOnly ? 'default' : 'outline'} size="lg" onClick={() => setMissing(label)}>{label}{key === 'email' ? <ArrowUpRight /> : <Icon />}</Button>;
 })}</div><Dialog open={Boolean(missing)} onOpenChange={open => { if (!open) setMissing(null); }}><DialogContent><DialogHeader><DialogTitle>{missing === 'Download Resume' ? 'Resume coming soon' : 'Contact details coming soon'}</DialogTitle><DialogDescription>{missing === 'Download Resume' ? 'Janakiram’s resume has not been added yet.' : 'This profile’s contact destination has not been added yet.'}</DialogDescription></DialogHeader><Button variant="outline" onClick={() => setMissing(null)}>Close</Button></DialogContent></Dialog></>;
}
