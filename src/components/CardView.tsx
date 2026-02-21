import { Card as CardType } from '@/types/game';

interface Props {
    card?: CardType;
    hidden?: boolean;
}

export default function CardView({ card, hidden = false }: Props) {
    const sizeClasses = "w-[44px] h-[62px] min-w-[44px] min-h-[62px] sm:w-[56px] sm:h-[80px] sm:min-w-[56px] sm:min-h-[80px] md:w-[72px] md:h-[104px] md:min-w-[72px] md:min-h-[104px]";

    if (hidden || !card) {
        return (
            <div className={`${sizeClasses} rounded outline-none border-2 border-indigo-800 bg-indigo-900 shadow-md flex items-center justify-center relative overflow-hidden`}>
                {/* Card back pattern */}
                <div className="absolute inset-1 border border-indigo-700/60 rounded-sm grid grid-cols-3 grid-rows-4 gap-0.5 p-0.5 opacity-60">
                    {Array.from({ length: 12 }).map((_, i) => <div key={i} className="bg-indigo-700/50 rounded-sm"></div>)}
                </div>
            </div>
        );
    }

    const isRed = card.suit === 'HEART' || card.suit === 'DIAMOND';
    const suitSymbol = { SPADE: '♠', HEART: '♥', DIAMOND: '♦', CLUB: '♣' }[card.suit];

    return (
        <div className={`${sizeClasses} rounded-md bg-white border border-gray-400 shadow-xl flex flex-col items-center py-1 sm:py-2 ${isRed ? 'text-red-600' : 'text-slate-900'} relative overflow-hidden transform hover:-translate-y-1 transition-transform`}>
            <span className="text-sm sm:text-lg md:text-xl font-black leading-none drop-shadow-sm">{card.rank === 1 ? 'A' : card.rank}</span>
            <span className="text-xl sm:text-2xl md:text-4xl mt-0.5 drop-shadow-md">{suitSymbol}</span>
            <span className="absolute bottom-0.5 sm:bottom-1 right-1 sm:right-2 text-[10px] sm:text-xs opacity-50 font-bold rotate-180 leading-none">{card.rank === 1 ? 'A' : card.rank}</span>
        </div>
    );
}
