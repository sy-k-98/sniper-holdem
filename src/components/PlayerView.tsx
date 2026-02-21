import { Player, GamePhase } from '@/types/game';
import CardView from './CardView';

interface Props {
    player: Player;
    isActiveTurn: boolean;
    phase: GamePhase;
}

export default function PlayerView({ player, isActiveTurn, phase }: Props) {
    const showCards = !player.isAI || phase === 'SHOWDOWN' || player.status === 'FOLDED';

    return (
        <div className={`relative flex flex-col items-center p-3 rounded-xl transition-all ${isActiveTurn ? 'bg-yellow-500/20 ring-2 ring-yellow-400 translate-y-[-4px]' : 'bg-black/50 border border-white/10'} ${player.status === 'FOLDED' || player.status === 'ELIMINATED' ? 'opacity-40 grayscale focus:grayscale-0' : ''}`}>

            {/* SNIPED BADGE */}
            {player.snipedTarget && (
                <div className="absolute -top-4 px-2 py-0.5 bg-red-600 text-[10px] text-white font-bold rounded-full border border-black z-20 shadow-md">
                    저격: {player.snipedTarget}
                </div>
            )}

            <div className="text-white font-bold mb-1 tracking-wide text-sm">{player.name}</div>

            <div className="flex items-center gap-1.5 bg-black/80 px-3 py-1 rounded-full mb-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <span className="text-sm font-bold text-yellow-400">{player.chips}</span>
            </div>

            <div className="flex gap-[-10px]">
                {player.hand.map((c, i) => (
                    <div key={i} className={`${i > 0 ? '-ml-6' : ''} z-0`}>
                        <CardView card={c} hidden={!showCards && player.status !== 'FOLDED' && player.status !== 'ELIMINATED'} />
                    </div>
                ))}
            </div>

            <div className="h-6 mt-2 flex items-center justify-center">
                {player.status !== 'PLAYING' && player.status !== 'WAITING' ? (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/10 text-white/80">
                        {player.status}
                    </span>
                ) : player.betAmount > 0 ? (
                    <span className="px-3 py-0.5 rounded-full text-xs font-black text-white bg-blue-600">
                        BET {player.betAmount}
                    </span>
                ) : null}
            </div>
        </div>
    );
}
