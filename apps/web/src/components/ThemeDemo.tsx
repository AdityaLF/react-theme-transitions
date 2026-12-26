"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeDirection, useThemeMotion, ThemeAnimation } from "react-theme-transitions";
import { 
  Package, 
  Copy, 
  FileCode, 
  ChevronRight, 
  FileText 
} from "lucide-react";
import { SiGithub } from "react-icons/si";

const ANIMATIONS: { id: string; animation: ThemeAnimation; direction?: ThemeDirection; name: string; duration: number }[] = [
  { id: "spotlight-reveal", animation: "spotlight-reveal", name: "spotlight-reveal.tsx", duration: 1200 },
  { id: "wave", animation: "wave", name: "wave.tsx", duration: 1500 },
  { id: "shutter-split", animation: "shutter-split", name: "shutter-split.tsx", duration: 1000 },
  { id: "curtain-reveal", animation: "curtain-reveal", name: "curtain-reveal.tsx", duration: 1000 },
  { id: "slide", animation: "slide", direction: "left", name: "slide.tsx", duration: 800 },
  { id: "neon-pulse", animation: "neon-pulse", name: "neon-pulse.tsx", duration: 800 },
];

const CodeLine = ({ num, children }: { num: number; children: React.ReactNode }) => (
  <div className="flex h-[19px] w-max min-w-full items-center gap-3 whitespace-nowrap group hover:bg-foreground/[0.02] transition-colors">
    <span className="w-4 text-right opacity-20 select-none font-mono shrink-0">{num}</span>
    <div className="flex-1">{children}</div>
  </div>
);

const CodeHighlight = ({ 
  animation,
  direction,
  onDirectionChange,
  duration,
  defaultDuration,
  onDurationChange
}: { 
  animation: ThemeAnimation; 
  direction?: ThemeDirection;
  onDirectionChange: (direction: ThemeDirection) => void;
  duration: number;
  defaultDuration: number;
  onDurationChange: (val: number) => void;
}) => {
  const [directionDraft, setDirectionDraft] = useState<string>(direction ?? "left");

  useEffect(() => {
    setDirectionDraft(direction ?? "left");
  }, [direction]);

  return (
    <div className="code-block font-mono">
      <CodeLine num={1}><span className="sh-keyword">&quot;use client&quot;</span>;</CodeLine>
      <CodeLine num={2}>&nbsp;</CodeLine>
      <CodeLine num={3}><span className="sh-keyword">import</span> {"{"} <span className="sh-function">useThemeMotion</span> {"}"} <span className="sh-keyword">from</span> <span className="sh-string">&quot;react-theme-transitions&quot;</span>;</CodeLine>
      <CodeLine num={4}>&nbsp;</CodeLine>
      <CodeLine num={5}><span className="sh-keyword">export function</span> <span className="sh-function">ThemeToggle</span>() {"{"}</CodeLine>
      <CodeLine num={6}><div className="pl-4"><span className="sh-keyword">const</span> {"{"} toggleTheme, isDarkMode, TransitionComponent {"}"} = <span className="sh-function">useThemeMotion</span>({"{"}</div></CodeLine>
      {direction ? (
        <>
          <CodeLine num={7}><div className="pl-8">animation: <span className="sh-string">&quot;{animation}&quot;</span>,</div></CodeLine>
          <CodeLine num={8}>
            <div className="pl-8 flex flex-nowrap items-center">
              <span className="mr-1">direction:</span>
              <span className="sh-string">&quot;</span>
              <input
                type="text"
                maxLength={5}
                value={directionDraft}
                onChange={(event) => {
                  setDirectionDraft(event.target.value);
                }}
                onBlur={() => {
                  const nextDirection = directionDraft.trim().toLowerCase();
                  if (["up", "down", "left", "right"].includes(nextDirection)) {
                    onDirectionChange(nextDirection as ThemeDirection);
                    setDirectionDraft(nextDirection);
                  } else {
                    setDirectionDraft(direction ?? "left");
                  }
                }}
                className="h-[17px] min-w-[16px] max-w-[48px] rounded border-none bg-black/[0.03] px-1 py-0 sh-string text-[11px] leading-[17px] outline-none dark:bg-white/[0.03]"
                style={{ width: `${Math.max(directionDraft.length, 1) * 7 + 8}px` }}
                aria-label="Slide direction"
              />
              <span className="sh-string">&quot;</span><span>,</span>
              <span className="ml-1 sh-comment italic">{"// Adjustable: up, down, left, right"}</span>
            </div>
          </CodeLine>
        </>
      ) : (
        <CodeLine num={7}><div className="pl-8">animation: <span className="sh-string">&quot;{animation}&quot;</span>,</div></CodeLine>
      )}
      <CodeLine num={direction ? 9 : 8}>
        <div className="pl-8 flex flex-nowrap items-center">
          <span className="mr-1">duration:</span>
          <input 
            type="number" 
            value={duration}
            onChange={(e) => {
              const val = e.target.value.slice(0, 4);
              if (val === "" || Number(val) >= 0) onDurationChange(Number(val));
            }}
            onBlur={(e) => {
              const val = Number(e.target.value);
              if (val < 100) onDurationChange(100);
              if (val > 5000) onDurationChange(5000);
            }}
            className="h-[17px] min-w-[18px] bg-black/[0.03] dark:bg-white/[0.03] border-none outline-none rounded px-1 py-0 sh-variable text-[11px] leading-[17px] transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-left"
            style={{ width: `${Math.max(String(duration).length, 1) * 7 + 8}px` }}
            min={100}
            max={5000}
          />
          <span>,</span>
          <span className="ml-1 sh-comment italic">{"// Adjustable: 100–5000ms (default: "}{defaultDuration}{"ms)"}</span>
        </div>
      </CodeLine>
      <CodeLine num={direction ? 10 : 9}><div className="pl-4">{"}"});</div></CodeLine>
      <CodeLine num={direction ? 11 : 10}>&nbsp;</CodeLine>
      <CodeLine num={direction ? 12 : 11}><div className="pl-4"><span className="sh-keyword">return</span> (</div></CodeLine>
      <CodeLine num={direction ? 13 : 12}><div className="pl-8"><span className="sh-tag">&lt;&gt;</span></div></CodeLine>
      <CodeLine num={direction ? 14 : 13}><div className="pl-12">{"{"}TransitionComponent{"}"}</div></CodeLine>
      <CodeLine num={direction ? 15 : 14}><div className="pl-12"><span className="sh-tag">&lt;button</span> <span className="sh-variable">type</span>=<span className="sh-string">&quot;button&quot;</span> <span className="sh-variable">onClick</span>={"{"}toggleTheme{"}"}<span className="sh-tag">&gt;</span></div></CodeLine>
      <CodeLine num={direction ? 16 : 15}><div className="pl-16">Switch to {"{"}isDarkMode ? <span className="sh-string">&quot;light&quot;</span> : <span className="sh-string">&quot;dark&quot;</span>{"}"} theme</div></CodeLine>
      <CodeLine num={direction ? 17 : 16}><div className="pl-12"><span className="sh-tag">&lt;/button&gt;</span></div></CodeLine>
      <CodeLine num={direction ? 18 : 17}><div className="pl-8"><span className="sh-tag">&lt;/&gt;</span></div></CodeLine>
      <CodeLine num={direction ? 19 : 18}><div className="pl-4">);</div></CodeLine>
      <CodeLine num={direction ? 20 : 19}>{"}"}</CodeLine>
    </div>
  );
};

export default function ThemeDemo({ readme }: { readme: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<string>("readme");
  const [copied, setCopied] = useState(false);
  const [customDurations, setCustomDurations] = useState<Record<string, number>>({});
  const [customDirections, setCustomDirections] = useState<Record<string, ThemeDirection>>({});
  const [isExpanded, setIsExpanded] = useState(false);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animationConfig = ANIMATIONS.find(a => a.id === activeTab) || ANIMATIONS[0];
  const selectedAnimation = activeTab === "readme" ? "spotlight-reveal" : animationConfig.animation;
  const selectedDirection = activeTab === "readme"
    ? undefined
    : customDirections[activeTab] ?? animationConfig.direction;
  const currentDuration = customDurations[activeTab === "readme" ? "spotlight-reveal" : activeTab] ?? animationConfig.duration;

  const { toggleTheme, TransitionComponent } = useThemeMotion({
    animation: selectedAnimation,
    direction: selectedDirection,
    duration: currentDuration,
  });

  const handleDurationChange = useCallback((newDuration: number) => {
    const durationKey = activeTab === "readme" ? "spotlight-reveal" : activeTab;
    setCustomDurations(prev => ({ ...prev, [durationKey]: newDuration }));
  }, [activeTab]);

  const handleDirectionChange = useCallback((newDirection: ThemeDirection) => {
    if (activeTab !== "readme") {
      setCustomDirections(prev => ({ ...prev, [activeTab]: newDirection }));
    }
  }, [activeTab]);

  const handleTrigger = useCallback((id: string) => {
    flushSync(() => setActiveTab(id));
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = null;

    if (id === "readme") {
      return;
    }

    transitionTimer.current = setTimeout(() => {
      toggleTheme();
      transitionTimer.current = null;
    }, 30);
  }, [toggleTheme]);

  useEffect(() => () => {
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText("npm install react-theme-transitions");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-12 md:pt-24 pb-12 md:pb-16 px-4 md:px-6 flex flex-col items-center bg-background text-foreground">
      {TransitionComponent}
      
      <div className="text-center mb-16 space-y-4 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">React Theme Transitions</h1>
        <p className="text-sm md:text-base opacity-50 max-w-lg mx-auto leading-relaxed">A React library for theme transitions, powered by the View Transition API.</p>
        <div className="flex items-center justify-center pt-2">
           <a href="https://github.com/AdityaLF/react-theme-transitions" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all text-xs font-semibold shadow-sm border border-white/20 dark:border-black/10">
              <SiGithub size={22} /> <span>View on GitHub</span> <ChevronRight size={12} className="opacity-60 dark:opacity-100 group-hover:translate-x-0.5 transition-transform" />
           </a>
        </div>
      </div>

      <motion.div className="install-bar cursor-pointer group mb-4 md:mb-8 relative overflow-hidden" onClick={copyToClipboard} animate={copied ? { borderColor: "var(--foreground)" } : { borderColor: "var(--border)" }}>
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/[0.03] to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
         <div className="flex items-center gap-3 relative z-10 text-xs md:text-sm">
           <Package size={16} className={`transition-all duration-300 ${copied ? "opacity-100 scale-100" : "opacity-40 group-hover:opacity-100"}`} />
           <span className={`font-mono transition-all duration-300 ${copied ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}>npm install react-theme-transitions</span>
         </div>
         <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-30 group-hover:opacity-100 transition-opacity whitespace-nowrap relative z-10">
            <Copy size={12} /> 
            <span className="hidden md:inline">{copied ? "Copied" : "Click to Copy"}</span>
         </div>
      </motion.div>

      {/* Main IDE Layout */}
      <div id="ide-preview" className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Helper Hint */}
        <div className="absolute -left-12 xl:-left-32 top-14 hidden xl:flex flex-col items-center gap-0 opacity-100 pointer-events-none z-[100] scale-110 origin-right transition-colors duration-500">
           <span className="text-2xl text-black dark:text-white font-[family-name:var(--font-caveat)] leading-tight -rotate-[5deg] text-center w-48 -ml-4">
             Select file to see<br/>transition!
           </span>
           <Image 
             src="/arrow.webp" 
             alt="Arrow" 
             width={115}
             height={100}
             className="w-[115px] h-auto dark:invert transition-all duration-500 -mt-6 ml-14"
             priority
           />
        </div>

        {/* IDE Container */}
        <div className="ide-container !flex-col md:!flex-row !h-auto md:!h-[600px] !bg-transparent md:!bg-background !shadow-none gap-4 md:gap-0 relative z-10 w-full overflow-visible">
          
          {/* Sidebar */}
          <div className="ide-sidebar !relative !w-full md:!w-[220px] !h-auto md:!h-full border border-border md:border-y-0 md:border-l-0 md:border-r rounded-xl md:rounded-none bg-sidebar flex flex-col overflow-hidden">
            <div className="ide-header !px-3 border-b border-border flex items-center shrink-0">
              <span className="ml-2 opacity-40 font-medium text-[10px] uppercase tracking-wider">Explorer</span>
            </div>
            <div className="pb-2 md:pb-4 flex-1 overflow-y-auto">
               <button
                 onClick={() => handleTrigger("readme")}
                 className={`sidebar-item group w-full ${activeTab === "readme" ? "active" : ""}`}
                 type="button"
               >
                 <FileText size={14} className={activeTab === "readme" ? "text-blue-500 opacity-100" : "opacity-40"} />
                 <span className="sidebar-item-label truncate">README.md</span>
               </button>
               <div className="px-3 mt-4 mb-2 flex items-center gap-1 opacity-40 font-bold uppercase text-[9px] tracking-widest">
                 <ChevronRight size={10} /> Transitions
               </div>
               {/* Show first 5 animations on mobile */}
               {ANIMATIONS.slice(0, 5).map((anim) => (
                  <button 
                    key={anim.id} 
                    onClick={() => handleTrigger(anim.id)} 
                    className={`sidebar-item group w-full ${activeTab === anim.id ? 'active' : ''}`} 
                    type="button"
                  >
                    <FileCode size={14} className={activeTab === anim.id ? 'text-blue-500 opacity-100' : 'opacity-40'} />
                    <span className="sidebar-item-label truncate">{anim.name}</span>
                  </button>
                ))}

               <div className="hidden md:block">
                  {ANIMATIONS.slice(5).map((anim) => (
                    <button 
                      key={`desktop-${anim.id}`} 
                      onClick={() => handleTrigger(anim.id)} 
                      className={`sidebar-item group w-full ${activeTab === anim.id ? 'active' : ''}`} 
                      type="button"
                    >
                      <FileCode size={14} className={activeTab === anim.id ? 'text-blue-500 opacity-100' : 'opacity-40'} />
                      <span className="sidebar-item-label truncate">{anim.name}</span>
                    </button>
                  ))}
               </div>

               <div className="md:hidden">
                 <AnimatePresence>
                   {isExpanded && (
                     <motion.div 
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       transition={{ duration: 0.3, ease: "easeInOut" }}
                       className="overflow-hidden"
                     >
                       {ANIMATIONS.slice(5).map((anim) => (
                          <button 
                            key={`mobile-${anim.id}`} 
                            onClick={() => handleTrigger(anim.id)} 
                            className={`sidebar-item group w-full ${activeTab === anim.id ? 'active' : ''}`} 
                            type="button"
                          >
                            <FileCode size={14} className={activeTab === anim.id ? 'text-blue-500 opacity-100' : 'opacity-40'} />
                            <span className="sidebar-item-label truncate">{anim.name}</span>
                          </button>
                        ))}
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>

               <button 
                 onClick={() => setIsExpanded(!isExpanded)}
                 className="md:hidden w-full flex items-center justify-center gap-2 py-1.5 text-blue-500 transition-all active:opacity-60 group"
               >
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] transition-all">
                   {isExpanded ? "Show Less" : `Show More (${ANIMATIONS.length - 5}+)`}
                 </span>
                 <ChevronRight size={12} className={`transition-transform duration-300 ${isExpanded ? "-rotate-90" : "rotate-90"}`} />
               </button>
            </div>
          </div>

          <div className="ide-content !relative !w-full md:!flex-1 !h-auto md:!h-full border border-border md:border-none rounded-xl md:rounded-none bg-[var(--ide-bg)] mt-4 md:mt-0 flex flex-col overflow-hidden text-[13px] md:text-sm">
            <div className="ide-header flex items-center gap-2 border-b border-border bg-[var(--ide-bg)]">
              {activeTab === "readme" ? <FileText size={14} className="text-blue-500" /> : <FileCode size={14} className="text-blue-500" />}
              <span className="opacity-60 font-medium">{activeTab === "readme" ? "README.md" : `${activeTab}.tsx`}</span>
            </div>
            <div className={`${activeTab === "readme" ? "px-4 py-2 md:px-6 md:py-4" : "p-2 md:p-4"} flex-1 overflow-auto bg-[var(--ide-bg)] min-h-[250px] md:min-h-0`}>
               {activeTab === "readme" ? readme : (
                  <div className="mb-4">
                    <CodeHighlight 
                      animation={selectedAnimation} 
                      direction={selectedDirection}
                      onDirectionChange={handleDirectionChange}
                      duration={currentDuration} 
                      defaultDuration={animationConfig.duration} 
                      onDurationChange={handleDurationChange}
                    />
                  </div>
               )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
