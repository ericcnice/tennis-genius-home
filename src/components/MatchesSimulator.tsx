import React, { useState, useEffect } from 'react';
import { TennisMatch, TennisPlayer, SlamType } from '../types';
import { Trophy, Zap, AlertCircle, Medal, ArrowUp, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MatchesSimulatorProps {
  onAddScore: (points: number) => void;
  userScore: number;
  highlightColor: string;
  accentColor: string;
  activeSlamId: SlamType;
}

// Initial players list
const players: Record<string, TennisPlayer> = {
  alcaraz: { id: 'alcaraz', name: 'Carlos Alcaraz', ranking: 3, country: 'Espanha', flag: '🇪🇸', avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=120&h=120' },
  sinner: { id: 'sinner', name: 'Jannik Sinner', ranking: 1, country: 'Itália', flag: '🇮🇹', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120' },
  djokovic: { id: 'djokovic', name: 'Novak Djokovic', ranking: 2, country: 'Sérvia', flag: '🇷🇸', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120' },
  nadal: { id: 'nadal', name: 'Rafael Nadal', ranking: 150, country: 'Espanha', flag: '🇪🇸', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120' },
  swiatek: { id: 'swiatek', name: 'Iga Świątek', ranking: 1, country: 'Polônia', flag: '🇵🇱', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120' },
  sabalenka: { id: 'sabalenka', name: 'Aryna Sabalenka', ranking: 2, country: 'Polônia', flag: '🏳️', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120' },
  bia: { id: 'bia', name: 'Bia Haddad Maia', ranking: 12, country: 'Brasil', flag: '🇧🇷', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120' },
  gauff: { id: 'gauff', name: 'Coco Gauff', ranking: 4, country: 'EUA', flag: '🇺🇸', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120&h=120' },
};

export const MatchesSimulator: React.FC<MatchesSimulatorProps> = ({
  onAddScore,
  userScore,
  highlightColor,
  accentColor,
  activeSlamId,
}) => {
  const [matches, setMatches] = useState<TennisMatch[]>([
    {
      id: 'm1',
      slamId: 'wimbledon',
      player1: players.alcaraz,
      player2: players.sinner,
      round: 'Final',
      status: 'live',
      score1: [6, 4, 3],
      score2: [4, 6, 2],
      currentPoints1: '30',
      currentPoints2: '40',
      server: 1,
      time: 'Live',
    },
    {
      id: 'm2',
      slamId: 'wimbledon',
      player1: players.swiatek,
      player2: players.gauff,
      round: 'Semifinal',
      status: 'upcoming',
      score1: [],
      score2: [],
      time: 'Hoje, 14:00',
    },
    {
      id: 'm3',
      slamId: 'wimbledon',
      player1: players.bia,
      player2: players.sabalenka,
      round: 'Quartas de Final',
      status: 'completed',
      score1: [7, 6, 6],
      score2: [5, 7, 3],
      realWinner: 'player1',
      prediction: 'player1',
      time: 'Encerrado',
    },
    {
      id: 'm4',
      slamId: 'wimbledon',
      player1: players.djokovic,
      player2: players.nadal,
      round: 'Semifinal',
      status: 'upcoming',
      score1: [],
      score2: [],
      time: 'Amanhã, 11:30',
    },
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  // Live score simulated ticker updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches((prevMatches) => {
        return prevMatches.map((match) => {
          if (match.status !== 'live') return match;

          // Process tennis point structure simulated transitions
          let pts1 = match.currentPoints1 || '0';
          let pts2 = match.currentPoints2 || '0';
          let s1 = [...match.score1];
          let s2 = [...match.score2];
          const currSetIndex = s1.length - 1;

          // Choose point server
          const currentServer = Math.random() > 0.4 ? match.server : (match.server === 1 ? 2 : 1);

          // Random point scorer
          if (Math.random() > 0.5) {
            // Player 1 scored point
            if (pts1 === '0') pts1 = '15';
            else if (pts1 === '15') pts1 = '30';
            else if (pts1 === '30') pts1 = '40';
            else if (pts1 === '40') {
              if (pts2 === '40') pts1 = 'A';
              else if (pts2 === 'A') pts2 = '40';
              else {
                // Game Player 1
                s1[currSetIndex] += 1;
                pts1 = '0';
                pts2 = '0';
              }
            } else if (pts1 === 'A') {
              // Game Player 1
              s1[currSetIndex] += 1;
              pts1 = '0';
              pts2 = '0';
            }
          } else {
            // Player 2 scored point
            if (pts2 === '0') pts2 = '15';
            else if (pts2 === '15') pts2 = '30';
            else if (pts2 === '30') pts2 = '40';
            else if (pts2 === '40') {
              if (pts1 === '40') pts2 = 'A';
              else if (pts1 === 'A') pts1 = '40';
              else {
                // Game Player 2
                s2[currSetIndex] += 1;
                pts1 = '0';
                pts2 = '0';
              }
            } else if (pts2 === 'A') {
              // Game Player 2
              s2[currSetIndex] += 1;
              pts1 = '0';
              pts2 = '0';
            }
          }

          // Check set conditions (classic tennis, win by 6 and lead of 2, max 7)
          const setGames1 = s1[currSetIndex];
          const setGames2 = s2[currSetIndex];
          if ((setGames1 >= 6 && setGames1 - setGames2 >= 2) || setGames1 === 7) {
            // Player 1 wins set, open next set if sets played is less than 3
            if (s1.length < 3) {
              s1.push(0);
              s2.push(0);
            } else {
              // Match over!
              return {
                ...match,
                status: 'completed',
                score1: s1,
                score2: s2,
                currentPoints1: undefined,
                currentPoints2: undefined,
                realWinner: 'player1',
              };
            }
          } else if ((setGames2 >= 6 && setGames2 - setGames1 >= 2) || setGames2 === 7) {
            if (s2.length < 3) {
              s1.push(0);
              s2.push(0);
            } else {
              return {
                ...match,
                status: 'completed',
                score1: s1,
                score2: s2,
                currentPoints1: undefined,
                currentPoints2: undefined,
                realWinner: 'player2',
              };
            }
          }

          return {
            ...match,
            currentPoints1: pts1,
            currentPoints2: pts2,
            score1: s1,
            score2: s2,
            server: currentServer as 1 | 2,
          };
        });
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Update simulation matching with selected Grand Slam context
  useEffect(() => {
    // Re-key matches to active slam list prefix
    setMatches((prev) =>
      prev.map((m) => ({
        ...m,
        slamId: activeSlamId,
      }))
    );
  }, [activeSlamId]);

  // Handle predicting a player win
  const handlePredict = (matchId: string, choice: 'player1' | 'player2') => {
    const currentMatch = matches.find((m) => m.id === matchId);
    if (!currentMatch || currentMatch.status === 'completed') return;

    // Check if user already predicted the same choice
    if (currentMatch.prediction === choice) return;

    // Trigger score points adding and clean animated popup alert
    onAddScore(30);
    setNotification(`Palpite de Campeão registrado para ${choice === 'player1' ? currentMatch.player1.name : currentMatch.player2.name}! +30 XP`);

    setTimeout(() => {
      setNotification(null);
    }, 3800);

    setMatches((prevMatches) => {
      return prevMatches.map((m) => {
        if (m.id === matchId) {
          return {
            ...m,
            prediction: choice,
          };
        }
        return m;
      });
    });
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-display font-black text-black select-none">
            🎾 Faça seus Palpites Clássicos
          </h3>
          <p className="text-sm text-zinc-500 font-sans mt-0.5">
            Interaja com as partidas simuladas abaixo. Clique em um jogador para escolhê-lo como campeão!
          </p>
        </div>
        
        {/* Dynamic header stats badge info */}
        <div className="flex items-center gap-3 bg-black text-white px-4 py-2 rounded-xl self-start border-2 border-black shadow-[3px_3px_0px_0px_rgba(29,255,0,0.5)]">
          <Zap className="h-4 w-4 text-[#1DFF00] fill-[#1DFF00]" />
          <div className="font-mono text-xs">
            SEU SCORE: <span className="text-[#1DFF00] font-bold text-sm ml-1">{userScore} XP</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3.5 bg-black text-[#1DFF00] rounded-xl border border-[#1DFF00] shadow-md flex items-center gap-2.5 text-xs font-mono font-bold"
          >
            <Activity className="h-4 w-4 animate-pulse shrink-0" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4 md:grid-cols-2">
        {matches.map((match) => {
          const isLive = match.status === 'live';
          const isCompleted = match.status === 'completed';
          const upcoming = match.status === 'upcoming';
          const pred1 = match.prediction === 'player1';
          const pred2 = match.prediction === 'player2';

          return (
            <div
              key={match.id}
              className={`bg-[#F6F6F6] border-2 rounded-2xl p-4 transition-all duration-300 relative ${
                isLive
                  ? 'border-zinc-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  : 'border-zinc-200 hover:border-zinc-300'
              }`}
            >
              {/* Match status meta */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-extrabold uppercase bg-white border border-zinc-200 px-2 py-0.5 rounded-full text-zinc-600">
                  {match.round}
                </span>

                {isLive ? (
                  <span className="inline-flex items-center gap-1.5 py-0.5 px-2 bg-red-100 border border-red-200 text-red-700 font-mono text-[9px] font-extrabold rounded-full animate-pulse uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                    AO VIVO
                  </span>
                ) : isCompleted ? (
                  <span className="text-[9px] font-mono py-0.5 px-2 bg-zinc-200 text-zinc-700 font-extrabold rounded-full uppercase">
                    Encerrado
                  </span>
                ) : (
                  <span className="text-[9px] font-mono py-0.5 px-2 bg-zinc-100 text-zinc-500 font-bold rounded-full">
                    {match.time}
                  </span>
                )}
              </div>

              {/* Player 1 Row Section */}
              <button
                disabled={isCompleted}
                onClick={() => handlePredict(match.id, 'player1')}
                className={`w-full text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between mb-2 group ${
                  pred1
                    ? 'bg-black border-black text-white'
                    : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={match.player1.avatar}
                      alt={match.player1.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-zinc-300 group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-0 right-0 bg-white border border-zinc-200 text-xs w-5 h-5 rounded-full flex items-center justify-center p-0 shadow-sm leading-none">
                      {match.player1.flag}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-extrabold text-sm">{match.player1.name}</span>
                      {match.server === 1 && isLive && (
                        <span className="w-2 h-2 rounded-full bg-[#1DFF00] border border-black animate-ping" />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 group-hover:text-zinc-500">
                      ATP No.{match.player1.ranking} • {match.player1.country}
                    </span>
                  </div>
                </div>

                {/* Score section or Predict button */}
                <div className="flex items-center gap-3">
                  {/* Sets scores mapping */}
                  {!upcoming && (
                    <div className="flex gap-1.5 font-mono text-xs">
                      {match.score1.map((setScore, index) => (
                        <span
                          key={index}
                          className={`w-5 h-5 flex items-center justify-center rounded ${
                            index === match.score1.length - 1 && isLive
                              ? 'bg-red-50 text-red-700 border border-red-200 font-black'
                              : 'text-zinc-400 font-medium'
                          }`}
                        >
                          {setScore}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Serve Point indicators */}
                  {isLive && match.currentPoints1 && (
                    <span className="font-mono text-xs bg-black text-[#1DFF00] font-black border border-zinc-400 px-1.5 py-0.5 rounded shadow-sm">
                      {match.currentPoints1}
                    </span>
                  )}

                  {/* Selection indicator state */}
                  {!isCompleted && (
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        pred1
                          ? 'border-[#1DFF00] bg-[#1DFF00]'
                          : 'border-zinc-300 bg-zinc-50 group-hover:border-zinc-400'
                      }`}
                    >
                      {pred1 && <span className="w-2 h-2 rounded-full bg-black" />}
                    </div>
                  )}

                  {isCompleted && match.realWinner === 'player1' && (
                    <Trophy className="h-4.5 w-4.5 text-yellow-500 fill-yellow-500 shrink-0" />
                  )}
                </div>
              </button>

              {/* Player 2 Row Section */}
              <button
                disabled={isCompleted}
                onClick={() => handlePredict(match.id, 'player2')}
                className={`w-full text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                  pred2
                    ? 'bg-black border-black text-white'
                    : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={match.player2.avatar}
                      alt={match.player2.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-zinc-300 group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-0 right-0 bg-white border border-zinc-200 text-xs w-5 h-5 rounded-full flex items-center justify-center p-0 shadow-sm leading-none">
                      {match.player2.flag}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-extrabold text-sm">{match.player2.name}</span>
                      {match.server === 2 && isLive && (
                        <span className="w-2 h-2 rounded-full bg-[#1DFF00] border border-black animate-ping" />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 group-hover:text-zinc-500">
                      ATP No.{match.player2.ranking} • {match.player2.country}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {!upcoming && (
                    <div className="flex gap-1.5 font-mono text-xs">
                      {match.score2.map((setScore, index) => (
                        <span
                          key={index}
                          className={`w-5 h-5 flex items-center justify-center rounded ${
                            index === match.score2.length - 1 && isLive
                              ? 'bg-red-50 text-red-700 border border-red-200 font-black'
                              : 'text-zinc-400 font-medium'
                          }`}
                        >
                          {setScore}
                        </span>
                      ))}
                    </div>
                  )}

                  {isLive && match.currentPoints2 && (
                    <span className="font-mono text-xs bg-black text-[#1DFF00] font-black border border-zinc-400 px-1.5 py-0.5 rounded shadow-sm">
                      {match.currentPoints2}
                    </span>
                  )}

                  {!isCompleted && (
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        pred2
                          ? 'border-[#1DFF00] bg-[#1DFF00]'
                          : 'border-zinc-300 bg-zinc-50 group-hover:border-zinc-400'
                      }`}
                    >
                      {pred2 && <span className="w-2 h-2 rounded-full bg-black" />}
                    </div>
                  )}

                  {isCompleted && match.realWinner === 'player2' && (
                    <Trophy className="h-4.5 w-4.5 text-yellow-500 fill-yellow-500 shrink-0" />
                  )}
                </div>
              </button>

              {/* Footer match state meta detail */}
              <div className="mt-3 pt-3 border-t border-zinc-200/60 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                {isCompleted ? (
                  <span className="flex items-center gap-1 text-green-700 font-bold bg-green-50 border border-green-100 py-0.5 px-2 rounded">
                    <Medal className="h-3 w-3" /> Palpite Acertado! (+100 XP)
                  </span>
                ) : (
                  <span>Disputando pontos de bônus por set vencedor</span>
                )}
                
                {match.prediction ? (
                  <span className="text-zinc-700 font-bold uppercase tracking-wider text-[9px] bg-yellow-200 px-1.5 py-0.5 rounded border border-yellow-300">
                    Palpite: {match.prediction === 'player1' ? 'P1' : 'P2'}
                  </span>
                ) : (
                  <span className="italic">Faça seu palpite</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
