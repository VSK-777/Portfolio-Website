"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronRight, ChevronLeft, X, Sparkles, Layers, Cpu, Server, Activity, Network, Lock, Zap, Globe, Database } from 'lucide-react';
import { PremiumMarkdown, highlightKeywords } from '@/lib/markdown';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { ProjectItem } from '@/lib/content';

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

export function Projects({ projects }: { projects: ProjectItem[] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFlagshipIndex, setActiveFlagshipIndex] = useState(0);
  
  if (!projects || projects.length === 0) return null;

  const flagship = projects.find(p => p.name === "AI Algo Coach");
  const flagship2 = projects.find(p => p.name === "VSK AI Connect");
  const flagship3 = projects.find(p => p.name === "ArogyaMitra");

  const flagshipsList = [flagship, flagship2, flagship3].filter((p): p is ProjectItem => Boolean(p));
  const nextFlagship = () => setActiveFlagshipIndex((prev) => (prev + 1) % flagshipsList.length);
  const prevFlagship = () => setActiveFlagshipIndex((prev) => (prev - 1 + flagshipsList.length) % flagshipsList.length);

  const others = projects.filter(p => p.name !== "AI Algo Coach" && p.name !== "VSK AI Connect" && p.name !== "ArogyaMitra");

  // Robust parser for features markdown
  const parseFeatures = (content: string) => {
     if (!content) return { features: [], fallback: "" };
     const features: { title: string, desc: string }[] = [];
     const lines = content.split('\n');
     
     let currentTitle = "";
     let currentDesc: string[] = [];
     let canParse = true;

     for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('###')) {
           if (currentTitle) {
              features.push({ title: currentTitle, desc: currentDesc.join(' ') });
           }
           currentTitle = line.replace(/^###\s*/, '');
           currentDesc = [];
        } else if (line.startsWith('- **')) {
           // Alternative format: - **Feature:** Desc
           if (currentTitle) {
              features.push({ title: currentTitle, desc: currentDesc.join(' ') });
           }
           const match = line.match(/-\s*\*\*(.*?)\*\*(.*)/);
           if (match) {
              currentTitle = match[1].replace(':', '').trim();
              currentDesc = [match[2].trim()];
           }
        } else if (line.startsWith('- ') && !currentTitle) {
           // Plain bullet list, we can't extract title well.
           canParse = false; break;
        } else if (line && currentTitle) {
           currentDesc.push(line.replace(/^-\s*/, ''));
        }
     }
     
     if (currentTitle) {
        features.push({ title: currentTitle, desc: currentDesc.join(' ') });
     }

     return { features: canParse && features.length > 0 ? features : [], fallback: content };
  };

  const flagshipFeatures = flagship ? parseFeatures(flagship.features?.content) : { features: [], fallback: "" };
  const flagship3Features = flagship3 ? parseFeatures(flagship3.features?.content) : { features: [], fallback: "" };

  return (
    <section id="projects" className="py-32 relative">
      <div className="section-container">
        <SectionIntro 
          label="Featured Work"
          title="Products & Engineering"
          subtitle="A selection of software projects demonstrating scalable architecture, clean code, and intuitive user experiences."
        />

        
        {/* Flagships Carousel */}
        {flagshipsList.length > 0 && (
          <div className="relative mb-24 group/carousel">
             <div className="relative">
               <AnimatePresence mode="wait">
                 <motion.div
                   key={activeFlagshipIndex}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   transition={{ duration: 0.3 }}
                   className="glass-panel p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden group border-white/10 lg:h-[880px] flex flex-col"
                 >
                    {flagship && flagshipsList[activeFlagshipIndex] === flagship && (
                      <>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50 pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 h-full items-stretch">
              <div className="flex flex-col h-full min-h-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-4 w-fit border border-primary/20">
                  <Sparkles size={14} /> Flagship Project
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight gradient-text leading-tight">{flagship.description.data.title || flagship.name}</h3>
                
                <div className="text-lg text-foreground mb-4 font-medium leading-relaxed">
                   {highlightKeywords(flagship.description.data.short_description || "")}
                </div>
                
                <div className="mb-4 text-muted-foreground flex-1 min-h-0 overflow-y-auto pr-1">
                   <PremiumMarkdown compact content={flagship.description.content} />
                </div>
                
                <div className="flex flex-wrap gap-2 mb-5">
                  {flagship.techStack.content.split('\n').filter((l: string) => l.startsWith('- ') || l.startsWith('* ')).slice(0, 8).map((tech: string, i: number) => (
                    <span key={i} className="px-3 py-1.5 bg-background/50 text-foreground rounded-xl text-xs font-medium border border-white/10 hover:border-primary/50 transition-colors">
                      {tech.replace(/^[-*]\s*/, '')}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-auto pt-2">
                  {flagship.description.data.demo && (
                    <a href={flagship.description.data.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                      Launch Demo <ExternalLink size={18} />
                    </a>
                  )}
                  {flagship.description.data.github && (
                    <a href={flagship.description.data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:scale-105 border border-white/10">
                      <GithubIcon size={18} /> Source Code
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-5 h-full">
                 {/* Premium Mockup Area */}
                 <div className="flex-1 min-h-[280px] w-full rounded-3xl overflow-hidden flex items-center justify-center relative group-hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-all duration-700 border border-white/10 bg-gradient-to-br from-background via-muted to-background p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50"></div>
                    <div className="w-full h-full rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md flex flex-col overflow-hidden shadow-2xl">
                       {/* Mock UI Header */}
                       <div className="h-10 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                       </div>
                       {/* Mock UI Body */}
                       <div className="flex-1 p-6 flex flex-col gap-4 relative">
                          <div className="w-1/3 h-6 bg-white/10 rounded animate-pulse"></div>
                          <div className="w-full h-32 bg-primary/10 rounded-xl border border-primary/20 relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                          </div>
                          <div className="w-2/3 h-4 bg-white/5 rounded"></div>
                          <div className="w-1/2 h-4 bg-white/5 rounded"></div>
                       </div>
                    </div>
                 </div>

                 {/* Feature Grid */}
                 {flagshipFeatures.features.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 auto-rows-fr">
                       {flagshipFeatures.features.slice(0, 4).map((f, i) => (
                          <div key={i} className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors h-full flex flex-col justify-between min-h-[120px]">
                             <div className="text-primary mb-2">
                                {i % 2 === 0 ? <Cpu size={18} /> : <Layers size={18} />}
                             </div>
                             <h4 className="font-bold text-foreground text-sm mb-1">{f.title}</h4>
                             <p className="text-xs text-muted-foreground line-clamp-2">{f.desc}</p>
                          </div>
                       ))}
                    </div>
                 ) : (
                    <div className="glass-panel p-6 rounded-2xl bg-white/5 border-white/5">
                       <PremiumMarkdown content={flagshipFeatures.fallback} />
                    </div>
                 )}
              </div>
            </div>
          </>
                    )}
                    {flagship2 && flagshipsList[activeFlagshipIndex] === flagship2 && (
                      <>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-secondary/5 via-transparent to-primary/5 opacity-50 pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 h-full items-stretch">
              <div className="flex flex-col h-full min-h-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-wide uppercase mb-4 w-fit border border-secondary/20">
                  <Network size={14} /> Enterprise Systems
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white leading-tight">{flagship2.description.data.title || flagship2.name}</h3>
                
                <div className="text-lg text-foreground mb-4 font-medium leading-relaxed">
                   {highlightKeywords(flagship2.description.data.short_description || "")}
                </div>
                
                <div className="mb-4 text-muted-foreground flex-1 min-h-0 overflow-y-auto pr-1">
                   <PremiumMarkdown compact content={flagship2.description.content} />
                </div>

                {flagship2.techStack?.content && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {flagship2.techStack.content.split('\n').filter((l: string) => l.startsWith('- ') || l.startsWith('* ')).slice(0, 8).map((tech: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 bg-background/50 text-foreground rounded-xl text-xs font-medium border border-white/10 hover:border-secondary/50 transition-colors">
                        {tech.replace(/^[-*]\s*/, '')}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-4 mt-auto pt-2">
                  {flagship2.description.data.demo && (
                    <a href={flagship2.description.data.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 bg-secondary text-secondary-foreground rounded-2xl font-bold hover:bg-secondary/90 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                      Launch Platform <ExternalLink size={18} />
                    </a>
                  )}
                  {flagship2.description.data.github && (
                    <a href={flagship2.description.data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:scale-105 border border-white/10">
                      <GithubIcon size={18} /> Architecture Source
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-5 h-full">
                 {/* Live System Architecture Visualization */}
                 <div className="flex-1 min-h-[280px] w-full rounded-3xl overflow-hidden flex flex-col items-center justify-center relative transition-all duration-700 border border-white/10 bg-[#0a0a0e] p-5 shadow-2xl">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent opacity-50"></div>
                    
                    {/* Floating Connection Nodes */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                       <motion.div animate={{ y: [-20, 20, -20], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[10%] left-[20%] w-32 h-32 bg-primary/10 rounded-full blur-2xl"></motion.div>
                       <motion.div animate={{ y: [20, -20, 20], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-[10%] right-[20%] w-40 h-40 bg-secondary/10 rounded-full blur-2xl"></motion.div>
                    </div>

                    <div className="w-full h-full flex flex-col items-center justify-between relative z-10 py-4">
                       
                       {/* Layer 1: Frontend */}
                       <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl backdrop-blur-md w-3/4 shadow-lg">
                          <Globe className="text-blue-400" size={24} />
                          <div className="flex-1">
                             <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Frontend Layer</div>
                             <div className="text-sm font-bold text-white">React + WebSocket Client</div>
                          </div>
                          <div className="text-[10px] bg-white/10 px-2 py-1 rounded text-white">Vercel</div>
                       </div>

                       {/* Data Flow Line */}
                       <div className="flex-1 w-px bg-gradient-to-b from-blue-400/50 to-secondary/50 relative">
                          <motion.div 
                             animate={{ y: [0, 50, 0], opacity: [0, 1, 0] }}
                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                             className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-secondary rounded-full shadow-[0_0_10px_rgba(34,211,238,1)]"
                          />
                       </div>

                       {/* Layer 2: Secure Backend */}
                       <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl backdrop-blur-md w-full shadow-lg relative group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                          <Server className="text-secondary relative z-10" size={24} />
                          <div className="flex-1 relative z-10">
                             <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Application Core</div>
                             <div className="text-sm font-bold text-white">Spring Boot 4.1 + JWT + Socket.IO</div>
                          </div>
                          <div className="text-[10px] bg-white/10 px-2 py-1 rounded text-white relative z-10">Render</div>
                       </div>

                       {/* Split Data Flow Lines */}
                       <div className="flex-1 w-1/2 flex justify-between relative px-8">
                          <div className="w-px h-full bg-gradient-to-b from-secondary/50 to-purple-400/50 relative">
                             <motion.div animate={{ y: [0, 40, 0], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }} className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(192,132,252,1)]" />
                          </div>
                          <div className="w-px h-full bg-gradient-to-b from-secondary/50 to-green-400/50 relative">
                             <motion.div animate={{ y: [0, 40, 0], opacity: [0, 1, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "linear", delay: 1 }} className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,1)]" />
                          </div>
                       </div>

                       {/* Layer 3: Infrastructure */}
                       <div className="flex gap-4 w-full justify-between">
                          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl backdrop-blur-md w-[48%] shadow-lg">
                             <Activity className="text-purple-400" size={20} />
                             <div>
                                <div className="text-[10px] text-muted-foreground font-bold uppercase">AI Processing</div>
                                <div className="text-xs font-bold text-white">Spring AI / Llama 3.3</div>
                             </div>
                          </div>
                          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl backdrop-blur-md w-[48%] shadow-lg">
                             <Database className="text-green-400" size={20} />
                             <div>
                                <div className="text-[10px] text-muted-foreground font-bold uppercase">Persistence</div>
                                <div className="text-xs font-bold text-white">PostgreSQL</div>
                             </div>
                          </div>
                       </div>

                    </div>
                 </div>

                 {/* Engineering Capability Cards */}
                 <div className="grid grid-cols-2 gap-4 auto-rows-fr">
                    <div className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors group cursor-default h-full flex flex-col justify-between min-h-[120px]">
                       <div className="flex items-center gap-3 mb-2">
                          <Zap size={18} className="text-secondary group-hover:scale-110 transition-transform" />
                          <h4 className="font-bold text-foreground text-sm">Real-Time Sync</h4>
                       </div>
                       <p className="text-xs text-muted-foreground">Bidirectional event streams with Socket.IO and WebSockets.</p>
                    </div>
                    <div className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors group cursor-default h-full flex flex-col justify-between min-h-[120px]">
                       <div className="flex items-center gap-3 mb-2">
                          <Lock size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
                          <h4 className="font-bold text-foreground text-sm">Secure Auth</h4>
                       </div>
                       <p className="text-xs text-muted-foreground">Stateless JWT authentication and Spring Security integration.</p>
                    </div>
                    <div className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors group cursor-default h-full flex flex-col justify-between min-h-[120px]">
                       <div className="flex items-center gap-3 mb-2">
                          <Activity size={18} className="text-purple-400 group-hover:scale-110 transition-transform" />
                          <h4 className="font-bold text-foreground text-sm">AI Integration</h4>
                       </div>
                       <p className="text-xs text-muted-foreground">Context-aware conversational memory using Groq and Llama 3.</p>
                    </div>
                    <div className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors group cursor-default h-full flex flex-col justify-between min-h-[120px]">
                       <div className="flex items-center gap-3 mb-2">
                          <Server size={18} className="text-green-400 group-hover:scale-110 transition-transform" />
                          <h4 className="font-bold text-foreground text-sm">Deployed</h4>
                       </div>
                       <p className="text-xs text-muted-foreground">Deployed across Vercel and Render with PostgreSQL persistence.</p>
                    </div>
                 </div>
              </div>
            </div>
          </>
                    )}
                    {flagship3 && flagshipsList[activeFlagshipIndex] === flagship3 && (
                      <>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-purple-500/5 via-transparent to-purple-500/5 opacity-50 pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 h-full items-stretch">
              <div className="flex flex-col h-full min-h-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-sm font-bold tracking-wide uppercase mb-4 w-fit border border-purple-500/20">
                  <Activity size={14} /> AI Healthcare Systems
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white leading-tight">{flagship3.description.data.title || flagship3.name}</h3>
                
                <div className="text-lg text-foreground mb-4 font-medium leading-relaxed">
                   {highlightKeywords(flagship3.description.data.short_description || "")}
                </div>
                
                <div className="mb-4 text-muted-foreground flex-1 min-h-0 overflow-y-auto pr-1">
                   <PremiumMarkdown compact content={flagship3.description.content} />
                </div>
                
                <div className="flex flex-wrap gap-2 mb-5">
                  {flagship3.techStack.content.split('\n').filter((l: string) => l.startsWith('- ') || l.startsWith('* ')).slice(0, 8).map((tech: string, i: number) => (
                    <span key={i} className="px-3 py-1.5 bg-background/50 text-foreground rounded-xl text-xs font-medium border border-white/10 hover:border-purple-500/50 transition-colors">
                      {tech.replace(/^[-*]\s*/, '').replace(/\*\*/g, '')}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-auto pt-2">
                  {flagship3.description.data.demo && (
                    <a href={flagship3.description.data.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 bg-purple-600 text-white rounded-2xl font-bold hover:bg-purple-600/90 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                      Launch System <ExternalLink size={18} />
                    </a>
                  )}
                  {flagship3.description.data.github && (
                    <a href={flagship3.description.data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:scale-105 border border-white/10">
                      <GithubIcon size={18} /> Source Code
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-5 h-full">
                 {/* Premium Mockup Area */}
                 <div className="flex-1 min-h-[280px] w-full rounded-3xl overflow-hidden flex items-center justify-center relative group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] transition-all duration-700 border border-white/10 bg-gradient-to-br from-background via-[#1a1025] to-background p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent opacity-50"></div>
                    <div className="w-full h-full rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md flex flex-col overflow-hidden shadow-2xl">
                       <div className="h-10 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                          <div className="ml-4 h-4 w-24 bg-white/10 rounded"></div>
                       </div>
                       <div className="flex-1 p-6 flex flex-col gap-4 relative">
                          <div className="flex gap-4 mb-2">
                             <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-purple-400">AI</div>
                             <div className="flex-1 flex flex-col justify-center gap-2">
                                <div className="w-3/4 h-3 bg-white/10 rounded"></div>
                                <div className="w-1/2 h-3 bg-white/10 rounded"></div>
                             </div>
                          </div>
                          <div className="w-full h-24 bg-purple-500/10 rounded-xl border border-purple-500/20 relative overflow-hidden flex items-center justify-center">
                             <Activity className="text-purple-400/50" size={32} />
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mt-auto">
                             <div className="h-12 bg-white/5 rounded-lg"></div>
                             <div className="h-12 bg-white/5 rounded-lg"></div>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Feature Grid */}
                 {flagship3Features.features.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 auto-rows-fr">
                       {flagship3Features.features.slice(0, 4).map((f, i) => (
                          <div key={i} className="glass-panel p-4 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-colors h-full flex flex-col justify-between min-h-[120px]">
                             <div className="text-purple-400 mb-2">
                                {i % 2 === 0 ? <Activity size={18} /> : <Database size={18} />}
                             </div>
                             <h4 className="font-bold text-foreground text-sm mb-1">{f.title}</h4>
                             <p className="text-xs text-muted-foreground line-clamp-2">{f.desc}</p>
                          </div>
                       ))}
                    </div>
                 ) : (
                    <div className="glass-panel p-6 rounded-2xl bg-white/5 border-white/5">
                       <PremiumMarkdown content={flagship3Features.fallback} />
                    </div>
                 )}
              </div>
            </div>
          </>
                    )}
                 </motion.div>
               </AnimatePresence>
             </div>

             {/* Navigation Buttons on sides */}
             {flagshipsList.length > 1 && (
               <>
                 <button 
                   onClick={prevFlagship}
                   className="absolute top-1/2 -left-5 md:-left-8 -translate-y-1/2 p-3 bg-background/80 border border-white/10 rounded-full hover:bg-white/10 text-white z-20 backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 transition-all hover:scale-110 shadow-lg"
                 >
                   <ChevronLeft size={24} />
                 </button>
                 <button 
                   onClick={nextFlagship}
                   className="absolute top-1/2 -right-5 md:-right-8 -translate-y-1/2 p-3 bg-background/80 border border-white/10 rounded-full hover:bg-white/10 text-white z-20 backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 transition-all hover:scale-110 shadow-lg"
                 >
                   <ChevronRight size={24} />
                 </button>
                 
                 {/* Carousel Indicators */}
                 <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
                   {flagshipsList.map((_, idx) => (
                     <button 
                       key={idx} 
                       onClick={() => setActiveFlagshipIndex(idx)}
                       className={`h-2 rounded-full transition-all duration-300 ${idx === activeFlagshipIndex ? 'w-8 bg-primary' : 'w-2 bg-white/20 hover:bg-white/50'}`}
                     />
                   ))}
                 </div>
               </>
             )}
          </div>
        )}


        {/* Other Projects */}
        {others.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-10">
               <h3 className="text-3xl font-bold">More Projects</h3>
               <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
              {others.map((project, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-panel p-8 rounded-[2rem] flex flex-col h-full group hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  <div className="aspect-video bg-gradient-to-br from-muted to-background rounded-2xl mb-8 overflow-hidden flex items-center justify-center border border-white/5 relative group-hover:shadow-lg transition-all">
                    <Layers className="text-muted-foreground/50 group-hover:text-primary/50 transition-colors w-12 h-12" />
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.description.data.title || project.name}</h4>
                  
                  <div className="text-muted-foreground text-base mb-8 flex-grow line-clamp-3">
                    <PremiumMarkdown content={project.description.data.short_description || project.description.content.substring(0, 150) + '...'} />
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    <span className="text-foreground font-bold flex items-center gap-2 group-hover:text-primary transition-colors">
                      View Case Study <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="flex gap-3 text-muted-foreground">
                       {project.description.data.github && <GithubIcon size={20} className="hover:text-foreground transition-colors" />}
                       {project.description.data.demo && <ExternalLink size={20} className="hover:text-foreground transition-colors" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel p-8 md:p-12 rounded-[2.5rem] z-10 border border-white/10 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-4xl font-bold mb-8 pr-12">{selectedProject.description.data.title || selectedProject.name}</h2>
              
              <div className="aspect-video bg-gradient-to-br from-muted to-background rounded-3xl mb-10 flex items-center justify-center border border-white/5 shadow-inner">
                <Layers className="text-muted-foreground/30 w-24 h-24" />
              </div>
              
              <div className="mb-12">
                <PremiumMarkdown content={selectedProject.description.content} />
              </div>
              
              {selectedProject.features && selectedProject.features.content && (
                 <>
                   <h4 className="text-2xl font-bold mb-6">Key Features</h4>
                   <div className="mb-12">
                     <PremiumMarkdown content={selectedProject.features.content} />
                   </div>
                 </>
              )}

              <div className="flex flex-wrap gap-4 pt-8 border-t border-white/10 mt-12">
                {selectedProject.description.data.demo && (
                  <a href={selectedProject.description.data.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all hover:-translate-y-1">
                    Launch Demo <ExternalLink size={20} />
                  </a>
                )}
                {selectedProject.description.data.github && (
                  <a href={selectedProject.description.data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-8 py-4 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:-translate-y-1 border border-white/10">
                    <GithubIcon size={20} /> View Source
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
