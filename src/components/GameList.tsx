import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '../style/components/games.css';
import Game from './Game';
import { playSound } from '../lib/sounds';
import { useBackButton } from '../hooks/useBackButton';
import { horizontalStep } from '../lib/keys';
import { GAMES } from '../content/games';
import type { ScreenProps } from '../interfaces';

export default function GameList({ closing, onClosing, onClosed, bIconRef }: ScreenProps) {
    const [selectedGame, setSelectedGame] = useState(0);
    const [offsetX, setOffsetX] = useState(0);
    const pageRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    useBackButton('games', { closing, onClosing, bIconRef });

    useLayoutEffect(() => {
        const updateOffset = () => {
            const page = pageRef.current;
            const container = containerRef.current;
            if (!page || !container) return;

            const firstCard = container.querySelector<HTMLElement>('.game-container');
            if (!firstCard) return;

            const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
            const cardWidth = firstCard.getBoundingClientRect().width;
            const step = cardWidth + gap;

            const pageStyle = getComputedStyle(page);
            const padding = parseFloat(pageStyle.paddingLeft) + parseFloat(pageStyle.paddingRight);
            const visibleArea = page.getBoundingClientRect().width - padding;

            const visibleCount = Math.max(1, Math.floor((visibleArea + gap) / step));
            const currentPage = Math.floor(selectedGame / visibleCount);
            const totalWidth = GAMES.length * step - gap;
            const maxScroll = Math.max(0, totalWidth - visibleArea);
            const target = Math.min(currentPage * visibleCount * step, maxScroll);

            setOffsetX(-target);
        };

        updateOffset();

        const observer = new ResizeObserver(updateOffset);
        if (pageRef.current) observer.observe(pageRef.current);

        return () => observer.disconnect();
    }, [selectedGame]);

    useEffect(() => {
        if (closing) return;

        const onKeyDown = (event: KeyboardEvent) => {
            const step = horizontalStep(event.key);
            if (step === 0) return;

            const next = selectedGame + step;
            if (next < 0 || next >= GAMES.length) return;

            setSelectedGame(next);
            playSound('tile-hover.wav');
        };

        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [closing, selectedGame]);

    return (
        <div
            ref={pageRef}
            className={`games-page ${closing ? ' games-hidden' : ''}`}
            onTransitionEnd={(event) => {
                if (closing && event.target === event.currentTarget) onClosed(false);
            }}
        >
            <div
                ref={containerRef}
                style={{ transform: `translateX(${offsetX}px)` }}
                className="game-list-container"
            >
                {GAMES.map((game, index) => (
                    <Game
                        key={game.name}
                        image={`/components/games/${game.image}`}
                        name={game.name}
                        rating={game.rating}
                        icon={game.icon}
                        selected={selectedGame === index}
                    />
                ))}
            </div>
        </div>
    );
}
