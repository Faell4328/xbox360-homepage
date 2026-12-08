import '../style/components/gba-controls.css';

export default function GbaControls() {
    function interation(key: string) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    }
    return (
        <div>
            <div id="container-arrows">
                <div>
                    <img
                        className="gba-arrow"
                        onClick={() => interation('ArrowLeft')}
                        id="arrow-4"
                        src="/components/gba-controls/arrow-button.png"
                    />
                </div>
                <div>
                    <img
                        className="gba-arrow"
                        onClick={() => interation('ArrowUp')}
                        src="/components/gba-controls/arrow-button.png"
                    />
                    <img
                        className="gba-arrow"
                        style={{ opacity: '0' }}
                        src="/components/gba-controls/arrow-button.png"
                    />
                    <img
                        className="gba-arrow"
                        onClick={() => interation('ArrowDown')}
                        id="arrow-3"
                        src="/components/gba-controls/arrow-button.png"
                    />
                </div>
                <div>
                    <img
                        className="gba-arrow"
                        onClick={() => interation('ArrowRight')}
                        id="arrow-2"
                        src="/components/gba-controls/arrow-button.png"
                    />
                </div>
            </div>
            <div id="container-buttons">
                <div>
                    <img
                        className="gba-button-a"
                        onClick={() => interation('a')}
                        src="/components/gba-controls/button-a.png"
                    />
                    <img
                        className="gba-button-a"
                        style={{ opacity: '0' }}
                        src="/components/gba-controls/button-a.png"
                    />
                </div>
                <div>
                    <img
                        className="gba-button-b"
                        style={{ opacity: '0' }}
                        src="/components/gba-controls/button-b.png"
                    />
                    <img
                        className="gba-button-b"
                        onClick={() => interation('b')}
                        src="/components/gba-controls/button-b.png"
                    />
                </div>
            </div>
        </div>
    );
}
