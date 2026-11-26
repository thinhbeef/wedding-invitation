import { Check, Copy, Download, Heart } from 'lucide-react';
import { Reveal, SectionTitle } from '../components/layout/Section';
import gift from '../data/weddingGift.json';
import { useClipboard } from '../hooks/useClipboard';
import '../styles/wedding-gift.css';

export function GiftSection() {
  const { copied, copy } = useClipboard();
  const imageBase = `${import.meta.env.BASE_URL}images/wedding-gift-qr`;

  return (
    <section id="gift" data-nav="gift" aria-label="Mừng cưới" className="gift-section">
      <SectionTitle
        script="Gửi chút yêu thương"
        title="Mừng cưới"
        subtitle="Sự hiện diện và lời chúc của bạn là món quà quý giá nhất. Nếu muốn gửi thêm chút yêu thương, bạn có thể mừng cưới chúng mình qua tài khoản dưới đây."
      />

      <Reveal effect="scale" className="gift-card">
        <figure className="gift-qr-panel">
          <div className="gift-qr-frame">
            <img
              src={`${imageBase}.svg`}
              alt={`Mã QR mừng cưới ${gift.bankName}, ${gift.accountName}, số tài khoản ${gift.accountNumber}`}
              width={720}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Quét mã bằng ứng dụng ngân hàng</figcaption>
        </figure>

        <div className="gift-details">
          <p className="gift-eyebrow">Tài khoản nhận mừng cưới</p>
          <h3 className="gift-bank">{gift.bankName}</h3>
          <dl className="gift-account">
            <div>
              <dt>Chủ tài khoản</dt>
              <dd className="gift-account-name">{gift.accountName}</dd>
            </div>
            <div>
              <dt>Số tài khoản</dt>
              <dd className="gift-account-number">{gift.accountNumber}</dd>
            </div>
          </dl>
          <div className="gift-actions">
            <button type="button" onClick={() => void copy(gift.accountNumber)} className="gift-button gift-button--primary">
              {copied === true ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              Sao chép STK
            </button>
            <a href={`${imageBase}.png`} download="QR-mung-cuoi-Nhu-Y.png" className="gift-button">
              <Download size={16} aria-hidden="true" />
              Lưu mã QR
            </a>
          </div>
          <p className="gift-copy-status" role="status" aria-live="polite" aria-atomic="true">
            {copied === true
              ? 'Đã sao chép số tài khoản.'
              : copied === false
                ? 'Chưa sao chép được. Bạn có thể chọn số tài khoản ở trên để sao chép.'
                : '\u00a0'}
          </p>
          <p className="gift-save-note">Bạn có thể lưu mã QR để mở từ thư viện ảnh trong ứng dụng ngân hàng.</p>
        </div>
      </Reveal>

      <p className="gift-thanks">
        <Heart size={14} strokeWidth={1.3} aria-hidden="true" />
        Cảm ơn bạn đã yêu thương và chúc phúc cho chúng mình.
      </p>
    </section>
  );
}
