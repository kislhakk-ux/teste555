import React from 'react';
import { sound } from '../utils/sound';

interface QuickActionToolbarProps {
  onOpenShop: () => void;
  onOpenOrderBoard: () => void;
  onOpenRoadsideShop: () => void;
  onOpenNewspaper: () => void;
  onOpenMultiplayer: () => void;
  onlineCount?: number;
  onOpenSilo: () => void;
  onOpenBarn: () => void;
  onOpenLuckyWheel: () => void;
  onOpenBuildingShowcase: () => void;
  isMovingMode: boolean;
  onToggleMovingMode: () => void;
  onHarvestAllReady: () => void;
  hasHarvestableCrops: boolean;
}

export const QuickActionToolbar: React.FC<QuickActionToolbarProps> = ({
  onOpenShop,
  onOpenOrderBoard,
  onOpenRoadsideShop,
  onOpenNewspaper,
  onOpenMultiplayer,
  onlineCount = 1,
  onOpenSilo,
  onOpenBarn,
  onOpenLuckyWheel,
  onOpenBuildingShowcase,
  isMovingMode,
  onToggleMovingMode,
  onHarvestAllReady,
  hasHarvestableCrops,
}) => {
  return (
    <footer className="absolute bottom-3 left-0 right-0 z-30 px-3 flex justify-center pointer-events-none select-none">
      <div className="bg-gradient-to-r from-amber-950/95 via-amber-900/95 to-amber-950/95 border-2 border-amber-400/90 rounded-3xl p-1.5 sm:p-2 shadow-2xl flex items-center gap-1.5 sm:gap-2.5 pointer-events-auto backdrop-blur-xs max-w-full overflow-x-auto">
        {/* Farm Shop */}
        <button
          id="btn-bottom-shop"
          onClick={() => {
            sound.playClick();
            onOpenShop();
          }}
          className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-amber-600 to-yellow-400 hover:from-amber-500 hover:to-yellow-300 text-amber-950 rounded-2xl shadow-lg border-2 border-white active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <span className="text-xl sm:text-2xl">🛒</span>
          <span className="text-[10px] font-black tracking-tight">Loja</span>
        </button>

        {/* Truck Order Board */}
        <button
          id="btn-bottom-orders"
          onClick={() => {
            sound.playClick();
            onOpenOrderBoard();
          }}
          className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-amber-700 to-amber-500 hover:from-amber-600 hover:to-amber-400 text-white rounded-2xl shadow-lg border-2 border-amber-300 active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <span className="text-xl sm:text-2xl">📋</span>
          <span className="text-[10px] font-black tracking-tight">Pedidos</span>
        </button>

        {/* Roadside Stand */}
        <button
          id="btn-bottom-roadside"
          onClick={() => {
            sound.playClick();
            onOpenRoadsideShop();
          }}
          className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-2xl shadow-lg border-2 border-orange-300 active:scale-95 transition-all shrink-0 cursor-pointer"
          title="Minha Banca de Vendas"
        >
          <span className="text-xl sm:text-2xl">🏪</span>
          <span className="text-[10px] font-black tracking-tight">Banca</span>
        </button>

        {/* Newspaper (Jornal Diário) */}
        <button
          id="btn-bottom-newspaper"
          onClick={() => {
            sound.playClick();
            onOpenNewspaper();
          }}
          className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-red-700 to-red-500 hover:from-red-600 hover:to-red-400 text-white rounded-2xl shadow-lg border-2 border-red-300 active:scale-95 transition-all shrink-0 cursor-pointer"
          title="Jornal do Fazendeiro (Mercado Multiplayer)"
        >
          <span className="text-xl sm:text-2xl">📰</span>
          <span className="text-[10px] font-black tracking-tight">Jornal</span>
        </button>

        {/* Multiplayer & Connect Devices / APK */}
        <button
          id="btn-bottom-multiplayer"
          onClick={() => {
            sound.playClick();
            onOpenMultiplayer();
          }}
          className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-emerald-700 to-teal-500 hover:from-emerald-600 hover:to-teal-400 text-white rounded-2xl shadow-lg border-2 border-emerald-300 active:scale-95 transition-all shrink-0 cursor-pointer relative"
          title="Baixar App / APK no Celular e Multiplayer"
        >
          <span className="text-xl sm:text-2xl">📲</span>
          <span className="text-[10px] font-black tracking-tight">App / APK</span>
          <span className="absolute -top-1 -right-1 bg-emerald-400 text-emerald-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white shadow">
            {onlineCount}
          </span>
        </button>

        {/* Quick Harvest All (if ready crops exist) */}
        {hasHarvestableCrops && (
          <button
            id="btn-harvest-all"
            onClick={() => {
              onHarvestAllReady();
            }}
            className="flex flex-col items-center justify-center w-14 sm:w-16 h-14 bg-gradient-to-t from-emerald-600 to-green-400 hover:from-emerald-500 hover:to-green-300 text-white rounded-2xl shadow-lg border-2 border-white animate-bounce active:scale-95 transition-all shrink-0 cursor-pointer"
            title="Colher todos os canteiros prontos"
          >
            <span className="text-xl sm:text-2xl">✂️</span>
            <span className="text-[10px] font-black tracking-tight">Colher!</span>
          </button>
        )}

        {/* Silo */}
        <button
          id="btn-bottom-silo"
          onClick={() => {
            sound.playClick();
            onOpenSilo();
          }}
          className="flex flex-col items-center justify-center w-12 sm:w-14 h-14 bg-amber-900/80 hover:bg-amber-800 text-amber-100 rounded-2xl border border-amber-400/80 active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <span className="text-lg sm:text-xl">🌾</span>
          <span className="text-[9px] font-bold">Silo</span>
        </button>

        {/* Barn */}
        <button
          id="btn-bottom-barn"
          onClick={() => {
            sound.playClick();
            onOpenBarn();
          }}
          className="flex flex-col items-center justify-center w-12 sm:w-14 h-14 bg-amber-900/80 hover:bg-amber-800 text-amber-100 rounded-2xl border border-amber-400/80 active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <span className="text-lg sm:text-xl">🛖</span>
          <span className="text-[9px] font-bold">Celeiro</span>
        </button>

        {/* 3D Structure Models Gallery */}
        <button
          id="btn-bottom-models-showcase"
          onClick={() => {
            sound.playClick();
            onOpenBuildingShowcase();
          }}
          className="flex flex-col items-center justify-center w-12 sm:w-14 h-14 bg-gradient-to-t from-blue-900 to-indigo-700 hover:from-blue-800 hover:to-indigo-600 text-blue-100 rounded-2xl border-2 border-cyan-400 active:scale-95 transition-all shrink-0 shadow cursor-pointer"
          title="Ver Catálogo de Modelos 3D e Ângulos de Construções"
        >
          <span className="text-lg sm:text-xl">🏛️</span>
          <span className="text-[9px] font-bold">Modelos</span>
        </button>

        {/* Lucky Wheel */}
        <button
          id="btn-bottom-wheel"
          onClick={() => {
            sound.playClick();
            onOpenLuckyWheel();
          }}
          className="flex flex-col items-center justify-center w-12 sm:w-14 h-14 bg-purple-900/80 hover:bg-purple-800 text-purple-100 rounded-2xl border border-purple-400/80 active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <span className="text-lg sm:text-xl">🎡</span>
          <span className="text-[9px] font-bold">Roleta</span>
        </button>

        {/* Move / Edit Layout Mode Toggle */}
        <button
          id="btn-toggle-move-mode"
          onClick={() => {
            sound.playClick();
            onToggleMovingMode();
          }}
          className={`flex flex-col items-center justify-center w-12 sm:w-14 h-14 rounded-2xl border transition-all shrink-0 active:scale-95 cursor-pointer ${
            isMovingMode
              ? 'bg-amber-500 text-white border-white ring-2 ring-amber-300 animate-pulse'
              : 'bg-amber-900/80 hover:bg-amber-800 text-amber-100 border-amber-400/80'
          }`}
          title="Mover e organizar construções"
        >
          <span className="text-lg sm:text-xl">🛠️</span>
          <span className="text-[9px] font-bold">Mover</span>
        </button>
      </div>
    </footer>
  );
};
