import React from 'react';
import { LEVEL_XP_REQUIREMENTS } from '../constants/gameData';
import { sound } from '../utils/sound';

interface TopBarProps {
  level: number;
  xp: number;
  coins: number;
  gems: number;
  siloUsed: number;
  siloMax: number;
  barnUsed: number;
  barnMax: number;
  farmName: string;
  soundEnabled: boolean;
  musicEnabled: boolean;
  graphicsStyle?: '3d_rendered' | 'vector';
  onlineCount?: number;
  onToggleGraphicsStyle?: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onOpenSilo: () => void;
  onOpenBarn: () => void;
  onOpenAchievements: () => void;
  onOpenMultiplayer?: () => void;
  isVisiting?: boolean;
  visitingFarmName?: string;
  visitingLevel?: number;
  visitingLikes?: number;
  onLeaveVisiting?: () => void;
  onLikeVisitingFarm?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  level,
  xp,
  coins,
  gems,
  siloUsed,
  siloMax,
  barnUsed,
  barnMax,
  farmName,
  soundEnabled,
  musicEnabled,
  graphicsStyle = '3d_rendered',
  onlineCount = 1,
  onToggleGraphicsStyle,
  onToggleSound,
  onToggleMusic,
  onOpenSilo,
  onOpenBarn,
  onOpenAchievements,
  onOpenMultiplayer,
  isVisiting = false,
  visitingFarmName = '',
  visitingLevel = 1,
  visitingLikes = 0,
  onLeaveVisiting,
  onLikeVisitingFarm,
}) => {
  const currentLevelXpReq = LEVEL_XP_REQUIREMENTS[level] || 99999;
  const progressPercent = Math.min(100, Math.round((xp / currentLevelXpReq) * 100));

  // If in visitor mode, show special neighbor visitation banner
  if (isVisiting) {
    return (
      <header className="absolute top-0 left-0 right-0 z-40 px-3 py-2.5 bg-gradient-to-b from-amber-950/95 via-amber-900/90 to-transparent pointer-events-none select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
          {/* Visitor Farm Info */}
          <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-800 to-teal-900 border-2 border-emerald-300 px-3 py-1.5 rounded-2xl shadow-xl">
            <span className="text-2xl">🏡</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-white">
                  Visitando: {visitingFarmName}
                </span>
                <span className="text-[10px] bg-emerald-700 text-emerald-100 font-bold px-1.5 rounded-full">
                  Nível {visitingLevel}
                </span>
              </div>
              <span className="text-[10px] text-emerald-200 block">
                Você pode olhar a fazenda e comprar da banca dele!
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {/* Like Farm */}
            {onLikeVisitingFarm && (
              <button
                onClick={() => {
                  sound.playDing();
                  onLikeVisitingFarm();
                }}
                className="flex items-center gap-1.5 bg-pink-600 hover:bg-pink-500 text-white font-black text-xs px-3 py-2 rounded-xl shadow-lg border border-white active:scale-95 transition-all cursor-pointer"
              >
                <span>❤️ Curtir</span>
                {visitingLikes > 0 && <span>({visitingLikes})</span>}
              </button>
            )}

            {/* Leave & Return to own farm */}
            {onLeaveVisiting && (
              <button
                onClick={() => {
                  sound.playClick();
                  onLeaveVisiting();
                }}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-xs sm:text-sm px-4 py-2 rounded-xl shadow-lg border-2 border-white active:scale-95 transition-all cursor-pointer animate-pulse"
              >
                <span>⬅</span>
                <span>Voltar para Minha Fazenda</span>
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="absolute top-0 left-0 right-0 z-30 px-3 py-2 bg-gradient-to-b from-amber-950/90 via-amber-950/60 to-transparent pointer-events-none select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
        {/* Level & XP Badge */}
        <div
          onClick={onOpenAchievements}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-800 to-amber-900 border-2 border-amber-400/80 px-2.5 py-1.5 rounded-2xl shadow-lg cursor-pointer hover:brightness-110 active:scale-95 transition-all"
          title="Ver Nível e Conquistas"
        >
          {/* Level Star */}
          <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-full border-2 border-white shadow-md text-amber-950 font-black text-base">
            <span>{level}</span>
            <div className="absolute -bottom-1 text-[8px] uppercase tracking-tighter font-extrabold text-amber-900 bg-yellow-200 px-1 rounded-full">
              Nív
            </div>
          </div>

          {/* XP Bar & Farm Name */}
          <div className="flex flex-col min-w-[90px] sm:min-w-[120px]">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-100">
              <span className="truncate max-w-[80px] sm:max-w-[110px]">{farmName}</span>
              <span className="text-[10px] text-amber-300">
                {xp}/{currentLevelXpReq}
              </span>
            </div>
            <div className="w-full h-2.5 bg-amber-950/80 rounded-full overflow-hidden border border-amber-500/40 mt-0.5">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-cyan-300 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Currency (Coins & Gems) */}
        <div className="flex items-center gap-2">
          {/* Coins */}
          <div className="flex items-center gap-1.5 bg-amber-900/90 border-2 border-yellow-400 px-3 py-1 rounded-2xl shadow-md">
            <span className="text-lg">🪙</span>
            <span className="text-yellow-300 font-black text-sm sm:text-base tracking-wide">
              {coins.toLocaleString()}
            </span>
          </div>

          {/* Gems */}
          <div className="flex items-center gap-1.5 bg-emerald-950/90 border-2 border-emerald-400 px-3 py-1 rounded-2xl shadow-md">
            <span className="text-lg">💎</span>
            <span className="text-emerald-300 font-black text-sm sm:text-base tracking-wide">
              {gems.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Silo, Barn Capacity, Multiplayer & Settings Controls */}
        <div className="flex items-center gap-1.5">
          {/* Multiplayer & Connect Devices Button */}
          {onOpenMultiplayer && (
            <button
              id="btn-open-multiplayer"
              onClick={() => {
                sound.playClick();
                onOpenMultiplayer();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-2 border-emerald-300 shadow-md transition-all active:scale-95 cursor-pointer"
              title="Baixar App no Celular / Multiplayer Online"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span>📱</span>
              <span className="hidden sm:inline">Baixar App / Online</span>
              <span className="bg-emerald-900/60 px-1 py-0.2 rounded-full text-[10px]">
                {onlineCount} 🟢
              </span>
            </button>
          )}

          {/* Silo Capacity */}
          <button
            id="btn-open-silo-top"
            onClick={() => {
              sound.playClick();
              onOpenSilo();
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold shadow border transition-all cursor-pointer ${
              siloUsed >= siloMax
                ? 'bg-red-700 text-white border-red-300 animate-pulse'
                : 'bg-amber-900/80 text-amber-100 border-amber-400 hover:bg-amber-800'
            }`}
            title="Abrir Silo de Grãos"
          >
            <span>🌾</span>
            <span className="hidden sm:inline">Silo:</span>
            <span>
              {siloUsed}/{siloMax}
            </span>
          </button>

          {/* Barn Capacity */}
          <button
            id="btn-open-barn-top"
            onClick={() => {
              sound.playClick();
              onOpenBarn();
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold shadow border transition-all cursor-pointer ${
              barnUsed >= barnMax
                ? 'bg-red-700 text-white border-red-300 animate-pulse'
                : 'bg-amber-900/80 text-amber-100 border-amber-400 hover:bg-amber-800'
            }`}
            title="Abrir Celeiro"
          >
            <span>🛖</span>
            <span className="hidden sm:inline">Celeiro:</span>
            <span>
              {barnUsed}/{barnMax}
            </span>
          </button>

          {/* 3D Rendered Graphics / Vector Toggle */}
          {onToggleGraphicsStyle && (
            <button
              id="btn-toggle-graphics-style"
              onClick={() => {
                sound.playClick();
                onToggleGraphicsStyle();
              }}
              className={`flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-black shadow border transition-all cursor-pointer ${
                graphicsStyle === '3d_rendered'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white border-amber-300'
                  : 'bg-amber-950/80 text-amber-200 border-amber-400/60 hover:bg-amber-900'
              }`}
              title={
                graphicsStyle === '3d_rendered'
                  ? 'Estilo: 3D (Clique para 2D)'
                  : 'Estilo: 2D (Clique para 3D)'
              }
            >
              <span>{graphicsStyle === '3d_rendered' ? '✨ 3D' : '📐 2D'}</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={() => {
              sound.playClick();
              onToggleSound();
            }}
            className="w-8 h-8 rounded-xl bg-amber-950/80 border border-amber-400/60 text-white flex items-center justify-center text-sm hover:bg-amber-900 transition-colors cursor-pointer"
            title={soundEnabled ? 'Desativar Sons' : 'Ativar Sons'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          {/* Music Toggle */}
          <button
            id="btn-toggle-music"
            onClick={() => {
              sound.playClick();
              onToggleMusic();
            }}
            className="w-8 h-8 rounded-xl bg-amber-950/80 border border-amber-400/60 text-white flex items-center justify-center text-sm hover:bg-amber-900 transition-colors cursor-pointer"
            title={musicEnabled ? 'Desligar Música' : 'Ligar Música Relaxante'}
          >
            {musicEnabled ? '🎵' : '🎶'}
          </button>
        </div>
      </div>
    </header>
  );
};
