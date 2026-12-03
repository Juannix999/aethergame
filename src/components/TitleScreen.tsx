import React from 'react';
import { Play, Wrench, Trophy, Volume2, VolumeX, Settings } from 'lucide-react';
import { ShipConfig, ShipId, HighScoreRecord } from '../game/types';
import { SHIPS } from '../game/upgrades';
import { sound } from '../game/audio';
import { AirplaneIcon } from './AirplaneIcon';

interface TitleScreenProps {
  selectedShip: ShipConfig;
  onSelectShip: (ship: ShipConfig) => void;
  onStartGame: () => void;
  onOpenHangar: () => void;
  onOpenAchievements: () => void;
  onOpenSettings: () => void;
  coins: number;
  unlockedShips: ShipId[];
  isMuted: boolean;
  onToggleMute: () => void;
  highScore: HighScoreRecord | null;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedShip,
  onSelectShip,
  onStartGame,
  onOpenHangar,
  onOpenAchievements,
  onOpenSettings,
  coins,
  unlockedShips,
  isMuted,
  onToggleMute,
  highScore,
}) => {
  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-between p-4 sm:p-8 select-none pointer-events-auto">
      {/* Top Header Utilities: Coins, Settings Gear, Sound */}
      <div className="flex items-center justify-between w-full">
        {/* Play Store Currency Badge */}
        <button
          type="button"
          onClick={() => {
            sound.click();
            onOpenHangar();
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-amber-500/40 text-amber-300 font-mono text-xs font-semibold hover:border-amber-400 transition-colors shadow-sm"
        >
          <span className="text-sm">🪙</span>
          <span className="tabular-nums">{coins.toLocaleString()} CRÉDITOS</span>
        </button>

        {/* Action icons cluster */}
        <div className="flex items-center gap-2">
          {/* Settings Menu Gear Button ("Tuerca") */}
          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenSettings();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 transition-all text-xs font-semibold shadow-sm group"
            title="Ajustes de Sistema y Configuración"
          >
            <Settings className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform" />
            <span className="font-mono text-[11px] font-bold tracking-wide">AJUSTES</span>
          </button>

          {/* Sound toggle */}
          <button
            type="button"
            onClick={() => {
              sound.click();
              onToggleMute();
            }}
            className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors"
            title={isMuted ? 'Activar sonido' : 'Silenciar'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Hero Centerpiece: Title Typography & Main CTA */}
      <div className="flex flex-col items-center justify-center my-auto max-w-xl mx-auto text-center px-2">
        <div className="relative mb-2">
          <h1 className="font-heading font-black text-4xl sm:text-6xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-sky-200 to-cyan-400 drop-shadow-[0_0_24px_rgba(6,182,212,0.5)]">
            AETHER
          </h1>
          <div className="font-heading font-bold text-lg sm:text-2xl tracking-[0.4em] text-amber-400 -mt-1 sm:-mt-2 drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]">
            STRIKE
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide max-w-sm mb-6 text-balance">
          Combate aéreo táctico arcade. Pilota cazas de combate de última generación, esquiva fuego antiaéreo y derriba escuadrones enemigos y fortalezas aéreas.
        </p>

        {/* Primary Start CTA Button */}
        <button
          type="button"
          onClick={() => {
            sound.click();
            onStartGame();
          }}
          className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-white font-heading font-bold text-base sm:text-lg tracking-wider shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-[0.98] transition-all border border-cyan-300/40"
        >
          <Play className="w-5 h-5 fill-current transition-transform group-hover:scale-110" />
          <span>DESPEGAR Y VOLAR</span>
        </button>

        {/* High Score Notification if present */}
        {highScore && (
          <div className="mt-3 text-[11px] font-mono text-cyan-400/90 tracking-wide tabular-nums">
            RÉCORD: {highScore.score.toLocaleString()} PTS · OLEADA {highScore.wave}
          </div>
        )}
      </div>

      {/* Bottom Section: Ship Selection + Control Hints */}
      <div className="flex flex-col gap-3 max-w-2xl mx-auto w-full">
        {/* Ship Selector Cards with Real Airplane Shapes (Scrollable Fleet Roster) */}
        <div className="flex gap-2 sm:gap-2.5 w-full overflow-x-auto pb-1.5 px-0.5 no-scrollbar">
          {SHIPS.map((ship) => {
            const isUnlocked = unlockedShips.includes(ship.id);
            const isSelected = selectedShip.id === ship.id;

            return (
              <button
                key={ship.id}
                type="button"
                onClick={() => {
                  sound.click();
                  if (isUnlocked) {
                    onSelectShip(ship);
                  } else {
                    onOpenHangar();
                  }
                }}
                className={`relative shrink-0 w-32 sm:w-36 flex flex-col p-2 sm:p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-slate-900/95 border-cyan-400 shadow-md shadow-cyan-500/20 ring-1 ring-cyan-400/40'
                    : isUnlocked
                    ? 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <div className="w-8 h-8 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center p-1">
                    <AirplaneIcon shipId={ship.id} color={ship.color} className="w-6 h-6" />
                  </div>
                  {!isUnlocked ? (
                    <span className="text-[10px] font-mono font-semibold text-amber-400">🪙 {ship.cost}</span>
                  ) : isSelected ? (
                    <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-wider">Activo</span>
                  ) : null}
                </div>

                <div className="text-[11px] sm:text-xs font-bold font-heading truncate text-slate-100">
                  {ship.name}
                </div>

                <div className="text-[9px] sm:text-[10px] text-slate-400 truncate mt-0.5">
                  {ship.specialName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Secondary Sub-actions (Hangar / Logros) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenHangar();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 transition-colors shadow-sm"
          >
            <Wrench className="w-3.5 h-3.5 text-cyan-400" />
            <span>Hangar & Mejoras</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenAchievements();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 transition-colors shadow-sm"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Logros Play Games</span>
          </button>
        </div>

        {/* Single Flat Control Hint Line */}
        <div className="text-center text-[10px] sm:text-[11px] font-mono text-slate-400 tracking-wide">
          <span className="sm:hidden">Control táctil directo: arrastra tu dedo para mover el avión · Doble toque: Dash</span>
          <span className="hidden sm:inline">Arrastra en pantalla o WASD · Dash [Espacio / Doble toque] · Especial [E] · Pausa [Esc]</span>
        </div>
      </div>
    </div>
  );
};
