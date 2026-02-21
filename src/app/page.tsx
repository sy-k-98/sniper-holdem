"use client";

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import PlayerView from '@/components/PlayerView';
import CardView from '@/components/CardView';

export default function Home() {
  const store = useGameStore();
  const [mounted, setMounted] = useState(false);
  const [selectedSnipeHand, setSelectedSnipeHand] = useState('');
  const [selectedSnipeRank, setSelectedSnipeRank] = useState<number | null>(null);

  const HAND_TYPES = ['하이카드', '원페어', '투페어', '트리플', '스트레이트', '풀하우스', '포카드'];
  const RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (store.phase !== 'READY' && store.phase !== 'ANTE' && store.currentTurnPlayerId) {
      const p = store.players.find(x => x.id === store.currentTurnPlayerId);
      if (p?.isAI) {
        store.simulateAI();
      }
    }
  }, [store.currentTurnPlayerId, store.phase, store.simulateAI]);

  if (!mounted) return null;

  if (store.phase === 'READY') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white relative overflow-hidden">
        <h1 className="text-7xl font-black italic tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-amber-500 to-red-600 uppercase text-center">
          Sniper Hold'em
        </h1>
        <button onClick={() => store.startGame()} className="group px-10 py-4 bg-gradient-to-b from-red-500 to-red-700 rounded-full font-black text-xl shadow-[0_0_40px_rgba(220,38,38,0.5)]">
          PLAY NOW
        </button>
      </div>
    );
  }

  const human = store.players.find(p => !p.isAI);
  const isHumanTurn = store.currentTurnPlayerId === human?.id;
  const callAmount = store.highestBet - (human?.betAmount || 0);

  return (
    <div className="h-[100dvh] bg-[#0C1412] flex flex-col font-sans overflow-hidden text-sm">
      <div className="flex-1 w-full max-w-7xl mx-auto px-2 py-2 sm:px-4 sm:py-4 flex flex-col relative z-10 h-[100dvh]">

        {/* Phase Indicator */}
        <div className="absolute top-2 left-2 bg-black/50 text-white px-3 py-1.5 rounded-full font-bold border border-white/10 shrink text-xs sm:text-sm z-50">
          PHASE: <span className="text-yellow-400">{store.phase}</span>
        </div>

        {/* SNIPED LIST */}
        {store.snipedTargets.length > 0 && (
          <div className="absolute top-12 left-2 bg-red-900/50 text-rose-200 px-3 py-2 rounded-xl border border-red-500/30 text-xs sm:text-sm font-bold flex flex-col mt-2 z-50">
            <span className="text-red-400 mb-1">🎯 SNIPED TARGETS</span>
            {store.snipedTargets.map((t, i) => <div key={i}>- {t}</div>)}
          </div>
        )}

        <div className="flex justify-center gap-2 sm:gap-6 mt-1 sm:mt-2 pt-1 sm:pt-2 shrink border-red-500/30 text-xs sm:text-sm z-0">
          {store.players.filter(p => p.isAI).slice(0, 3).map(p => (
            <PlayerView key={p.id} player={p} isActiveTurn={store.currentTurnPlayerId === p.id} phase={store.phase} />
          ))}
        </div>

        <div className="flex flex-1 justify-between items-center my-0.5 sm:my-1 relative w-full px-1 min-h-[140px]">
          <div className="flex z-10 scale-90 sm:scale-100 origin-left">
            {store.players.filter(p => p.isAI).slice(3, 4).map(p => (
              <PlayerView key={p.id} player={p} isActiveTurn={store.currentTurnPlayerId === p.id} phase={store.phase} />
            ))}
          </div>

          {/* TABLE */}
          <div className="mx-auto flex flex-col items-center justify-center p-2 sm:p-4 bg-[#143224] border-[4px] sm:border-[8px] border-[#0A1A12] rounded-[40px] sm:rounded-[60px] shadow-xl relative z-0 flex-1 max-w-[650px] w-full mx-2 sm:mx-4 my-1">
            <div className="bg-black/60 px-4 sm:px-6 py-1 sm:py-2 rounded-full flex flex-col items-center mb-1.5 sm:mb-2">
              <span className="text-yellow-500 text-[8px] sm:text-[10px] font-black tracking-[0.2em] mb-0.5 mt-0.5">POT</span>
              <div className="text-yellow-400 font-bold text-lg sm:text-xl font-mono leading-none">{store.pot}</div>
            </div>

            <div className="flex gap-2 sm:gap-3 md:gap-4 p-2 sm:p-3 bg-black/20 rounded-xl">
              {store.communityCards.map((c, i) => (
                <CardView key={i} card={c} />
              ))}
              {Array.from({ length: 4 - store.communityCards.length }).map((_, i) => (
                <CardView key={`empty-${i}`} hidden />
              ))}
            </div>

            {/* SHOWDOWN MODAL */}
            {store.winnersInfo && (
              <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 rounded-[130px] backdrop-blur-sm">
                <div className="bg-slate-900 p-8 rounded-xl border border-yellow-500/50 flex flex-col items-center">
                  <h2 className="text-3xl font-black text-yellow-400 mb-2">{store.winnersInfo.winners.map(w => w.name).join(', ')} Win!</h2>
                  <p className="text-xl bg-white text-black px-3 py-1 font-bold rounded mb-4">{store.winnersInfo.handName}</p>
                  {store.winnersInfo.splitPotAmount > 0 && <p className="text-yellow-200">+{store.winnersInfo.splitPotAmount} CHIPS EARNED</p>}
                </div>
              </div>
            )}
          </div>

          <div className="flex z-10 scale-90 sm:scale-100 origin-right">
            {store.players.filter(p => p.isAI).slice(4, 5).map(p => (
              <PlayerView key={p.id} player={p} isActiveTurn={store.currentTurnPlayerId === p.id} phase={store.phase} />
            ))}
          </div>
        </div>

        {/* HUMAN PLAYER - Keep at Bottom */}
        <div className="flex flex-col items-center mt-auto gap-1 sm:gap-2 shrink-0 justify-end h-auto relative z-20">
          {human && (
            <div className="">
              <PlayerView player={human} isActiveTurn={store.currentTurnPlayerId === human.id} phase={store.phase} />
            </div>
          )}

          {/* CONTROLS */}
          <div className="bg-slate-800 p-2 sm:p-2.5 rounded-xl flex gap-1 sm:gap-1.5 shadow-xl shrink-0 w-full sm:w-auto overflow-x-auto overflow-y-hidden hide-scrollbar max-w-full z-10 mx-auto">
            {store.phase === 'SHOWDOWN' || store.phase === 'FINISHED' ? (
              <button onClick={store.startGame} className="px-6 sm:px-10 py-2.5 sm:py-4 bg-blue-600 text-white rounded-xl font-black min-w-[200px] sm:min-w-[300px]">Next Round</button>
            ) : store.phase === 'SNIPING' ? (
              <div className="flex flex-col gap-1 sm:gap-1 w-full animate-in fade-in slide-in-from-bottom-2">
                <div className="flex justify-between items-center mb-0 sm:mb-0.5">
                  <span className="text-yellow-400 font-bold text-sm sm:text-base">🎯 저격 (족보+숫자)</span>
                  <button
                    disabled={!isHumanTurn}
                    onClick={() => {
                      store.playerAction(human!.id, 'SNIPE', 0, '');
                      setSelectedSnipeHand('');
                      setSelectedSnipeRank(null);
                    }}
                    className="px-3 py-1 bg-gray-600 hover:bg-gray-500 text-white rounded font-bold disabled:opacity-50 text-[10px] sm:text-xs shrink-0 whitespace-nowrap">
                    PASS (포기)
                  </button>
                </div>

                {/* 1. 족보 선택 */}
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {HAND_TYPES.map(hand => (
                    <button
                      key={hand}
                      disabled={!isHumanTurn}
                      onClick={() => { setSelectedSnipeHand(hand); setSelectedSnipeRank(null); }}
                      className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded transition-all text-[11px] sm:text-sm font-bold border ${selectedSnipeHand === hand ? 'bg-red-600 text-white border-red-400 shadow-[0_0_8px_rgba(220,38,38,0.5)]' : 'bg-slate-700 text-gray-300 border-slate-600 hover:bg-slate-600 disabled:opacity-50'}`}
                    >
                      {hand}
                    </button>
                  ))}
                </div>

                {/* 2. 숫자 선택 (족보가 선택되었을 때만 표시) */}
                {selectedSnipeHand && (
                  <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-0.5 sm:mt-1">
                    {RANKS.map(rank => (
                      <button
                        key={rank}
                        disabled={!isHumanTurn}
                        onClick={() => setSelectedSnipeRank(rank)}
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded font-black text-[10px] sm:text-sm transition-all border ${selectedSnipeRank === rank ? 'bg-yellow-500 text-black border-yellow-300 shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 'bg-slate-800 text-gray-300 border-slate-600 hover:bg-slate-700 disabled:opacity-50'}`}
                      >
                        {rank}
                      </button>
                    ))}
                  </div>
                )}

                {/* 3. 최종 발사 버튼 */}
                <button
                  disabled={!isHumanTurn || !selectedSnipeHand || !selectedSnipeRank}
                  onClick={() => {
                    store.playerAction(human!.id, 'SNIPE', 0, `${selectedSnipeRank} ${selectedSnipeHand}`);
                    setSelectedSnipeHand('');
                    setSelectedSnipeRank(null);
                  }}
                  className="w-full mt-1 px-3 py-1.5 sm:py-2 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white rounded-md font-black text-xs sm:text-sm disabled:opacity-30 disabled:grayscale uppercase shadow-sm shrink-0 leading-tight"
                >
                  {selectedSnipeRank && selectedSnipeHand ? `SHOOOT (${selectedSnipeRank} ${selectedSnipeHand})` : 'SELECT HAND AND RANK'}
                </button>
              </div>
            ) : (
              <>
                <button disabled={!isHumanTurn} onClick={() => store.playerAction(human!.id, 'FOLD')} className="flex-1 min-w-[50px] sm:min-w-[80px] px-1 sm:px-2 py-1.5 sm:py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-md font-bold disabled:opacity-40 whitespace-nowrap text-[11px] sm:text-sm">FOLD</button>
                {callAmount > 0 ? (
                  <button disabled={!isHumanTurn} onClick={() => store.playerAction(human!.id, 'CALL')} className="flex-1 min-w-[60px] sm:min-w-[90px] px-1 sm:px-2 py-1.5 sm:py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-md font-bold disabled:opacity-40 whitespace-nowrap text-[11px] sm:text-sm">CALL <span className="ml-1 opacity-70">{callAmount}</span></button>
                ) : (
                  <button disabled={!isHumanTurn} onClick={() => store.playerAction(human!.id, 'CHECK')} className="flex-1 min-w-[60px] sm:min-w-[90px] px-1 sm:px-2 py-1.5 sm:py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md font-bold disabled:opacity-40 whitespace-nowrap text-[11px] sm:text-sm">CHECK</button>
                )}

                {/* RAISE BUTTON */}
                <button disabled={!isHumanTurn || human!.chips < callAmount + 5 || (store.highestBet + 5) > store.getMaxBetAllowed()} onClick={() => store.playerAction(human!.id, 'RAISE', 5)} className="flex-1 min-w-[70px] sm:min-w-[100px] px-1 sm:px-2 py-1.5 sm:py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-md font-bold disabled:opacity-40 whitespace-nowrap text-[11px] sm:text-sm">RAISE +5</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
