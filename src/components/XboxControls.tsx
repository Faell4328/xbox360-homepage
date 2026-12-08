import type { RefObject } from 'react';
import type { ScreenStatus } from '../types';

interface ControlsProps {
    closing: boolean;
    screen: ScreenStatus;
    arrowsIconRef: RefObject<HTMLImageElement | null>;
    aIconRef: RefObject<HTMLImageElement | null>;
    bIconRef: RefObject<HTMLImageElement | null>;
}

export default function XboxControls({
    closing,
    screen,
    arrowsIconRef,
    aIconRef,
    bIconRef,
}: ControlsProps) {
    const showArrows = screen !== 'dvd-screensaver';
    const showA = screen === 'dashboard';
    const showB = screen !== 'dashboard';

    return (
        <footer className={`controls-wrap ${closing ? 'show-animation' : ''}`}>
            <div className="controls">
                {showArrows && (
                    <div className="control control-arrows">
                        <img
                            ref={arrowsIconRef}
                            src="/components/xbox-controls/arrows-button.png"
                            alt=""
                        />
                        <p>Arrows</p>
                    </div>
                )}
                {showA && (
                    <div className="control">
                        <img ref={aIconRef} src="/components/xbox-controls/button-a.png" alt="" />
                        <p>Select</p>
                    </div>
                )}
                {showB && (
                    <div className="control">
                        <img ref={bIconRef} src="/components/xbox-controls/button-b.png" alt="" />
                        <p>Back</p>
                    </div>
                )}
            </div>
        </footer>
    );
}
