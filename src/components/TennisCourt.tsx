import React from 'react';
import { GrandSlam, SlamType } from '../types';
import { motion } from 'motion/react';
import { Check, Trophy, Globe, Activity, CircleCheck } from 'lucide-react';

interface TennisCourtProps {
  selectedSlam: GrandSlam;
  activeSlamId: SlamType;
  onSelectSlam: (slamId: SlamType) => void;
  slamsList: GrandSlam[];
}

export const TennisCourt: React.FC<TennisCourtProps> = ({
  selectedSlam,
  activeSlamId,
  onSelectSlam,
  slamsList,
}) => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      {/* Slam Surface Buttons/Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {slamsList.map((slam) => {
          const isActive = slam.id === activeSlamId;
          return (
            <button
              key={slam.id}
              onClick={() => onSelectSlam(slam.id)}
              className={`relative overflow-hidden rounded-xl border-3 p-4 transition-all duration-300 text-left cursor-pointer flex flex-col justify-between h-28 ${
                isActive
                  ? 'border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -translate-y-1'
                  : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100/80 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                {/* Visual Accent Court Indicator dot */}
                <div
                  className="w-4 height-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: slam.primaryColor }}
                />
                {isActive && (
                  <span className="p-0.5 bg-black rounded-full text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div>
                <span className="block text-xs font-mono text-zinc-500 uppercase font-bold tracking-wider">
                  {slam.surface}
                </span>
                <span className="block text-lg font-display font-black text-zinc-900 leading-tight">
                  {slam.name}
                </span>
              </div>

              {/* Court color sneakpeek stripe */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1.5"
                style={{ backgroundColor: slam.primaryColor }}
              />
            </button>
          );
        })}
      </div>

      {/* Main Beautiful Tennis Court SVG Illustration card */}
      <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden transition-all duration-300">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          
          {/* Detailed Tennis Court Graphical SVG */}
          <div className="md:col-span-7 flex justify-center items-center">
            <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-xl border-3 border-black overflow-hidden shadow-lg p-3" style={{ backgroundColor: selectedSlam.outerColor }}>
              <motion.div
                key={selectedSlam.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full relative border-2 border-dashed border-white/20 p-4"
                style={{ backgroundColor: selectedSlam.courtColor }}
              >
                {/* Standard Tennis Court Drawing */}
                <div className="absolute inset-x-8 inset-y-6 border-2 border-white flex flex-col justify-between">
                  {/* Tramlines dividers */}
                  {/* Left Alley */}
                  <div className="absolute top-0 bottom-0 left-0 w-4 border-r-2 border-white" />
                  {/* Right Alley */}
                  <div className="absolute top-0 bottom-0 right-0 w-4 border-l-2 border-white" />
                  
                  {/* Net horizontal center line */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/70 shadow-sm flex items-center justify-between">
                    <div className="w-1.5 h-3 bg-zinc-300 -ml-1 border border-zinc-500" />
                    <div className="w-1.5 h-3 bg-zinc-300 -mr-1 border border-zinc-500" />
                  </div>

                  {/* Net post/net details */}
                  <div className="absolute top-1/2 left-0 right-0 border-b-2 border-white/40 border-dashed" />

                  {/* Service court top boxes */}
                  <div className="absolute top-[28%] bottom-[28%] left-4 right-4 flex">
                    <div className="w-1/2 height-full border-r border-white" />
                    <div className="w-1/2 height-full" />
                  </div>
                  {/* Service court outline boundaries */}
                  <div className="absolute top-[28%] left-4 right-4 h-0.5 bg-white" />
                  <div className="absolute bottom-[28%] left-4 right-4 h-0.5 bg-white" />

                  {/* Baselines indicators */}
                  {/* Centre service marks */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-2 bg-white" />
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0.5 h-2 bg-white" />
                </div>

                {/* Simulated Floating Tennis Ball bounce indicator */}
                <motion.div
                  animate={{ 
                    y: [0, -35, 0],
                    x: [0, 40, 80],
                    scale: [1, 1.4, 1]
                  }}
                  transition={{ 
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute left-[20%] top-[70%] w-5 h-5 rounded-full flex items-center justify-center p-0.5 shadow-md border-2 border-white z-10"
                  style={{ backgroundColor: '#1DFF00' }}
                >
                  <div className="w-full h-full rounded-full border border-dashed border-white/60 opacity-80" />
                </motion.div>

                {/* Animated Bounce ripple circle */}
                <motion.div
                  animate={{ 
                    scale: [0.5, 2.2],
                    opacity: [1, 0]
                  }}
                  transition={{ 
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                  className="absolute left-[39%] top-[69%] w-8 h-8 rounded-full border-2 border-[#1DFF00] z-0"
                />

                {/* Animated Ace indicator text */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1.2, 1.2, 0.9], y: [0, -20, -20, -30] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                  className="absolute left-[45%] top-[78%] text-[10px] font-mono font-black py-0.5 px-2 bg-black text-[#1DFF00] rounded uppercase border border-white tracking-widest pointer-events-none"
                >
                  Ace! +15 pts
                </motion.span>
                
                {/* Tennis Genius Court Tag label */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/80 px-2 py-0.5 rounded-md pointer-events-none border border-white/20">
                  <span className="text-[9px] font-mono tracking-widest text-[#1DFF00]">TENNIS GENIUS 2026</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Detailed Features breakdown based on active Grand Slam */}
          <div className="md:col-span-5 flex flex-col justify-center gap-5">
            <div>
              <span className="text-xs font-mono font-bold uppercase py-1 px-2.5 rounded-full bg-zinc-100 text-zinc-700 border border-zinc-300">
                {selectedSlam.location}
              </span>
              <h3 className="text-3xl font-display font-black text-zinc-900 mt-3 select-none">
                Estilo {selectedSlam.name}
              </h3>
              <p className="text-sm text-zinc-600 mt-2 font-sans">
                Seja na grama tradicional de Londres, no saibro vermelho de Paris, ou nas quadras de piso duro de Nova York, o Tennis Genius ajusta toda a atmosfera para você viver a emoção de cada Grand Slam.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex gap-3 items-start">
                <div className="p-1.5 rounded-md bg-zinc-100 border border-zinc-200 mt-0.5">
                  <Trophy className="h-4 w-4 text-black" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-bold text-zinc-900 leading-snug">Chaveamento Dinâmico</h4>
                  <p className="text-xs text-zinc-500 font-sans">Escolha vencedores rodada por rodada desde as eliminatórias até a gloriosa Final.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-1.5 rounded-md bg-zinc-100 border border-zinc-200 mt-0.5">
                  <Globe className="h-4 w-4 text-black" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-bold text-zinc-900 leading-snug">Competições Customizadas</h4>
                  <p className="text-xs text-zinc-500 font-sans">Crie ligas privadas com amigos ou participe das ligas públicas do Australian Open, Roland Garros, Wimbledon e US Open.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-1.5 rounded-md bg-zinc-100 border border-zinc-200 mt-0.5">
                  <Activity className="h-4 w-4 text-black" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-bold text-zinc-900 leading-snug">Multi-Superfície Inteligente</h4>
                  <p className="text-xs text-zinc-500 font-sans">O app altera as métricas e estatísticas considerando o tipo de superfície para te dar insights preciosos de palpite.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs text-zinc-400 font-mono italic">
                A cor ativa no app muda dinamicamente de acordo com o torneio em jogo!
              </span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
