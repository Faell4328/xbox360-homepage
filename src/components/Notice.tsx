import '../style/components/notice.css';

export default function Notice() {
    return (
        <div id="notice">
            <div id="notice-container">
                <div id="notice-content">
                    <img id="arrow" src="/components/notice/rotate.png" />
                    <img id="phone" src="/components/notice/phone.png" />
                </div>
                <p>
                    This site is designed for landscape mode, please rotate your device to continue
                </p>
            </div>
        </div>
    );
}
