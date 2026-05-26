import React, { useMemo } from 'react';
import { LeaderboardUser } from '../types';
import { Trophy, Users, Percent, Flame, ArrowUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface LeaderboardAndStatsProps {
  userScore: number;
}

export const LeaderboardAndStats: React.FC<LeaderboardAndStatsProps> = ({ userScore }) => {
  // Static simulated global players leaderboard
  const rawLeaderboard: LeaderboardUser[] = [
    { rank: 1, name: 'Gustavo Kuerten Fan', points: 2150, accuracy: 89, flag: '🇧🇷', streak: 12 },
    { rank: 2, name: 'Sinner_Army', points: 1980, accuracy: 83, flag: '🇮🇹', streak: 8 },
    { rank: 3, name: 'RogerLegend', points: 1840, accuracy: 80, flag: '🇨🇭', streak: 5 },
    { rank: 4, name: 'RafaKingOfClay', points: 1710, accuracy: 78, flag: '🇪🇸', streak: 3 },
    { rank: 5, name: 'Carlos_Champion', points: 1620, accuracy: 76, flag: '🇪🇸', streak: 4 },
    { rank: 6, name: 'WimbledonWatcher', points: 1530, accuracy: 72, flag: '🇬🇧', streak: 2 },
    { rank: 7, name: 'Marta_Ace', points: 1480, accuracy: 70, flag: '🇵🇹', streak: 1 },
    { rank: 8, name: 'Você (Tennis Genius)', points: 1400, accuracy: 68, flag: '🇧🇷', isUser: true, streak: 0 },
    { rank: 9, name: 'Tennis_Lover99', points: 1390, accuracy: 65, flag: '🇫🇷', streak: 1 },
    { rank: 10, name: 'AceMachine', points: 1310, accuracy: 62, flag: '🇦🇺', streak: 0 },
  ];

  // Dynamic ranking recalculation based on user's current score
  const dynamicLeaderboard = useMemo(() => {
    // Replace the default User entry (Você) with the updated userScore
    const updated = rawLeaderboard.map((player) => {
      if (player.isUser) {
        // Update user score
        const countPredictions = Math.max(0, Math.floor((userScore - 1400) / 30));
        return {
          ...player,
          points: userScore,
          // accuracy improves slightly as user makes mockup correct predictions
          accuracy: Math.min(94, 68 + countPredictions * 2),
          streak: countPredictions,
        };
      }
      return player;
    });

    // Re-sort elements by total points descending
    const sorted = [...updated].sort((a, b) => b.points - a.points);
    
    // Re-apply ranks
    return sorted.map((player, idx) => ({
      ...player,
      rank: idx + 1,
    }));
  }, [userScore]);

  // Find user rank to highlight
  const userRankIndex = dynamicLeaderboard.findIndex((p) => p.isUser);
  const userRank = userRankIndex + 1;

  return (
    <div className="grid gap-8 lg:grid-cols-12 w-full">
      {/* Competitors Ranking (Cols 7) */}
      <div className="lg:col-span-7 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between mb-5 select-none">
          <div>
            <h3 className="text-xl font-display font-black text-black">
              🏆 Ranking Global de Competidores
            </h3>
            <p className="text-xs text-zinc-500 font-sans mt-0.5">
              Tabela de classificação em tempo real do Grand Slam ativo.
            </p>
          </div>
          <div className="p-2 bg-zinc-100 border border-zinc-200 rounded-lg">
            <Trophy className="h-4 w-4 text-black" />
          </div>
        </div>

        {/* Competitor List rows */}
        <div className="flex flex-col gap-2 font-mono">
          {dynamicLeaderboard.map((player, idx) => {
            const isUser = player.isUser;
            return (
              <motion.div
                key={player.name}
                layout
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`flex items-center justify-between p-3 rounded-xl border-2 transition-colors ${
                  isUser
                    ? 'bg-black border-black text-white shadow-md'
                    : 'bg-[#F9F9F9] border-zinc-200 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Rank Badge position */}
                  <span
                    className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border ${
                      isUser
                        ? 'bg-[#1DFF00] text-black border-black font-black'
                        : player.rank <= 3
                        ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                        : 'bg-zinc-100 text-zinc-500 border-zinc-200'
                    }`}
                  >
                    {player.rank}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-sans font-bold flex items-center gap-1.5">
                      {player.name} {isUser && <Sparkles className="h-3.5 w-3.5 text-[#1DFF00] fill-black inline" />}
                    </span>
                    <span className="text-xs">{player.flag}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  {/* Current accurate prediction streaks indicators */}
                  {player.streak > 0 && (
                    <div className="flex items-center gap-1 text-[10px] text-red-500 font-bold bg-red-50 border border-red-100 py-0.5 px-1.5 rounded">
                      <Flame className="h-3 w-3 fill-red-500" />
                      <span>{player.streak}🔥</span>
                    </div>
                  )}

                  {/* Accuracy rate details */}
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-bold">{player.points} XP</span>
                    <span className="text-[9px] text-zinc-400 font-medium">Aprov. {player.accuracy}%</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Rank message overlay */}
        <div className="mt-4 p-3 bg-zinc-50 border border-zinc-200 rounded-xl text-center">
          <p className="text-xs text-zinc-600 font-sans">
            Seu Rank atual: <span className="font-bold text-black font-mono">No. {userRank} de 1,208</span>. Preveja as próximas partidas no simulador para subir ainda mais!
          </p>
        </div>
      </div>

      {/* Analytics widgets and poll survey (Cols 5) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Core numbers widgets layout */}
        <div className="bg-[#F6F6F6] border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
          <h4 className="text-sm font-display font-black text-black select-none uppercase tracking-wider">
            📊 Estatísticas da Comunidade
          </h4>

          <div className="grid grid-cols-2 gap-3.5 font-mono">
            {/* Stat Row 1 */}
            <div className="bg-white border-2 border-zinc-200 rounded-xl p-3 flex flex-col">
              <span className="text-zinc-400 text-[10px] font-bold uppercase">Palpitadores</span>
              <span className="text-lg font-black text-black mt-1 flex items-center gap-1">
                <Users className="h-4 w-4 text-zinc-600" /> 12K+
              </span>
              <span className="text-[9px] text-green-600 mt-1 flex items-center">
                <ArrowUp className="h-2.5 w-2.5" /> +15% esta semana
              </span>
            </div>

            {/* Stat Row 2 */}
            <div className="bg-white border-2 border-zinc-200 rounded-xl p-3 flex flex-col">
              <span className="text-zinc-400 text-[10px] font-bold uppercase">Aproveit. Médio</span>
              <span className="text-lg font-black text-black mt-1 flex items-center gap-1">
                <Percent className="h-4 w-4 text-zinc-600" /> 68.4%
              </span>
              <span className="text-[9px] text-zinc-400 mt-1">Margem histórica</span>
            </div>

            {/* Stat Row 3 */}
            <div className="bg-white border-2 border-zinc-200 rounded-xl p-3 flex flex-col col-span-2">
              <span className="text-zinc-400 text-[10px] font-bold uppercase">Slam Ativo Mais Disputado</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-black text-black">Wimbledon Open</span>
                <span className="text-xs bg-zinc-100 py-0.5 px-2 rounded-full border border-zinc-200">Grama</span>
              </div>
            </div>
          </div>
        </div>

        {/* Community Polling widget */}
        <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
          <div>
            <h4 className="text-sm font-display font-black text-black select-none uppercase tracking-wider">
              🗳️ Enquete da Comunidade
            </h4>
            <p className="text-xs text-zinc-500 font-sans mt-0.5">
              Quem levará o título de Simples Masculino em Wimbledon 2026?
            </p>
          </div>

          <div className="flex flex-col gap-3 font-sans">
            {/* Poll 1 */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Jannik Sinner 🇮🇹</span>
                <span className="font-mono text-zinc-600">42%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
                <div className="h-full bg-black rounded-full" style={{ width: '42%' }} />
              </div>
            </div>

            {/* Poll 2 */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Carlos Alcaraz 🇪🇸</span>
                <span className="font-mono text-zinc-600">38%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
                <div className="h-full bg-black rounded-full animate-pulse" style={{ width: '38%' }} />
              </div>
            </div>

            {/* Poll 3 */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Novak Djokovic 🇷🇸</span>
                <span className="font-mono text-zinc-600">15%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
                <div className="h-full bg-black rounded-full" style={{ width: '15%' }} />
              </div>
            </div>

            {/* Poll 4 */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Outros</span>
                <span className="font-mono text-zinc-600">5%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
                <div className="h-full bg-black rounded-full" style={{ width: '5%' }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
