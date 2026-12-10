import { useCallback, useEffect, useRef, useState } from 'react';
import { playSound } from '../lib/sounds';
import Notice from '../components/Notice';
import Notification from '../components/Notification';
import Tile from '../components/Tile';
import GameList from '../components/GameList';
import XboxControls from '../components/XboxControls';
import DvdScreensaver from '../components/DvdScreensaver';
import AboutMe from '../components/AboutMe';
import ThemeSelector from '../components/ThemeSelector';
import { buildGrid, gridRows, move, tileAtCell } from '../lib/grid';
import { flash } from '../lib/dom';
import { useDiscTray } from '../hooks/useDiscTray';
import { useTimeouts } from '../hooks/useTimeouts';
import { directionOf } from '../lib/keys';
import { TILES, TRAY_TILE } from '../content/tiles';
import type { ScreenStatus } from '../types';
import GbaControls from '../components/GbaControls';

const A_RELEASE_DELAY = 500;
const REDIRECT_DELAY = 3000;

const GRID = buildGrid(TILES);
const LAYOUT = gridRows(GRID);

export default function Dashboard() {
    const [isMobile, setIsMobile] = useState(false);
    const [theme, setTheme] = useState('happy-wars');
    const { status: discStatus, statusRef, toggleTray } = useDiscTray();
    const schedule = useTimeouts();

    const [screen, setScreen] = useState<ScreenStatus>('notice');
    const [oldScreen, setOldScreen] = useState<ScreenStatus>('');
    const [closing, setClosing] = useState(false);
    const [selectedCell, setSelectedCell] = useState(0);
    const [aPressed, setAPressed] = useState(false);
    const [notification, setNotification] = useState({ text: '', nonce: 0 });

    const arrowsIconRef = useRef<HTMLImageElement>(null);
    const aIconRef = useRef<HTMLImageElement>(null);
    const bIconRef = useRef<HTMLImageElement>(null);
    const invalidKeyCount = useRef(0);
    const aPressTimeoutRef = useRef<number | undefined>(undefined);

    const notify = useCallback((text: string) => {
        setNotification((previous) => ({ text, nonce: previous.nonce + 1 }));
    }, []);

    const startClose = useCallback((source: string) => {
        playSound(source === 'notice' ? 'hud-open.wav' : 'back.mp3');
        setClosing(true);
    }, []);

    const finishClose = useCallback((withSound = true) => {
        if (withSound) playSound('startup-after-loading.wav');
        setClosing(false);

        setOldScreen('dashboard');
        setScreen('dashboard');
    }, []);

    useEffect(() => () => clearTimeout(aPressTimeoutRef.current), []);

    const handleSelect = useCallback(() => {
        setAPressed(true);
        clearTimeout(aPressTimeoutRef.current);
        aPressTimeoutRef.current = setTimeout(() => setAPressed(false), A_RELEASE_DELAY);
        flash(aIconRef.current);

        const tileIndex = tileAtCell(GRID, selectedCell);

        if (tileIndex === TRAY_TILE) {
            if (statusRef.current === 'Play') {
                playSound('hud-open.wav');
                setOldScreen(screen);
                setScreen('dvd-screensaver');
            } else {
                toggleTray();
            }
            return;
        }

        const tile = tileIndex === null ? undefined : TILES[tileIndex];
        playSound('hud-open.wav');

        if (tile?.redirect) {
            notify('You will be redirected in 3 seconds');
            schedule(() => {
                window.location.href = tile.redirect as string;
            }, REDIRECT_DELAY);
        } else if (tile?.open) {
            setOldScreen(screen);
            setScreen(tile.open);
        }
    }, [selectedCell, notify, statusRef, toggleTray, schedule]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (screen !== 'dashboard' || closing) return;

            const direction = directionOf(event.key);
            if (direction) {
                flash(arrowsIconRef.current);
                const next = move(GRID, selectedCell, direction);
                if (next !== null) {
                    setSelectedCell(next);
                    playSound('tile-hover.wav');
                }
                invalidKeyCount.current = 0;
                return;
            }

            if (event.key === 'a') {
                handleSelect();
                return;
            }

            invalidKeyCount.current += 1;
            if (invalidKeyCount.current > 5) {
                notify(
                    "You are pressing invalid keys, only the arrow keys and the keys 'a', 'b', 'x' and 'y' are allowed"
                );
                invalidKeyCount.current = 0;
            }
        };

        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [screen, closing, selectedCell, notify, handleSelect]);

    const selectedTile = tileAtCell(GRID, selectedCell);
    const isSelected = (tileIndex: number) =>
        screen === 'dashboard' && !closing && !aPressed && selectedTile === tileIndex;

    useEffect(() => {
        const isTouchDevice =
            matchMedia('(pointer: coarse)').matches && matchMedia('(hover: none)').matches;

        setIsMobile(isTouchDevice);

        const orientation = matchMedia('(orientation: landscape)');

        if (!orientation.matches) {
            setOldScreen(screen);
            setScreen('notice');
        } else {
            setOldScreen(screen);
            setScreen('dashboard');
        }

        orientation.addEventListener('change', (event) => {
            if (!event.matches) {
                setOldScreen(screen);
                setScreen('notice');
            } else if (screen == 'notice') {
                setOldScreen(screen);
                setScreen('dashboard');
            }
        });
    }, []);

    return (
        <main
            style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.5), transparent 50%, rgba(0, 0, 0, 0.5)),url('background/bg-${theme}.jpg')`,
            }}
            className="dashboard has-wallpaper"
        >
            <Notification message={notification.text} nonce={notification.nonce} />
            {screen == 'notice' && <Notice />}
            {screen === 'theme-selector' && (
                <ThemeSelector
                    closing={closing}
                    onClosing={startClose}
                    onClosed={finishClose}
                    bIconRef={bIconRef}
                    theme={theme}
                    setTheme={setTheme}
                />
            )}
            {screen === 'dvd-screensaver' && (
                <DvdScreensaver
                    closing={closing}
                    onClosing={startClose}
                    onClosed={finishClose}
                    bIconRef={bIconRef}
                />
            )}
            {screen === 'about-me' && (
                <AboutMe
                    closing={closing}
                    onClosing={startClose}
                    onClosed={finishClose}
                    bIconRef={bIconRef}
                />
            )}
            <div>
                {screen === 'games' && (
                    <GameList
                        closing={closing}
                        onClosing={startClose}
                        onClosed={finishClose}
                        bIconRef={bIconRef}
                    />
                )}
                <div
                    id="scene"
                    className={
                        screen == 'dashboard' && oldScreen == 'notice'
                            ? 'scene-show'
                            : screen != 'dashboard'
                              ? 'zoom-in'
                              : 'zoom-out'
                    }
                >
                    <nav></nav>
                    <table className="tiles-grid">
                        <tbody>
                            {LAYOUT.map((rowTiles, row) => (
                                <tr key={row}>
                                    {rowTiles.map((tileIndex) => (
                                        <Tile
                                            key={tileIndex}
                                            {...TILES[tileIndex]}
                                            status={
                                                tileIndex === TRAY_TILE ? discStatus : undefined
                                            }
                                            selected={isSelected(tileIndex)}
                                        />
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <XboxControls
                    closing={closing}
                    screen={screen}
                    arrowsIconRef={arrowsIconRef}
                    aIconRef={aIconRef}
                    bIconRef={bIconRef}
                />
            </div>
            {isMobile && <GbaControls />}
        </main>
    );
}
