// Donations.jsx — página de donaciones 💜
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../../styles/Donations.css'
import { Modal } from '../../components/pure/Modal'

// 🔑 TUS DIRECCIONES: una sola vez cada una, copiadas directo desde tu billetera.
// Una dirección por "familia" de red (las EVM comparten la misma 0x).
const ADDRESSES = {
  tron: 'TDQ8vm2e8roecvMwQRnhjdtD2pcrLVR9Hu', // empieza con T
  evm: '0xA4efeFE1527f9fa1EE1BBb9e5E877Bd2BeFb8104', // empieza con 0x (Ethereum, Base, Polygon, BSC...)
}

// 🪙 UNA LÍNEA POR CADA COMBINACIÓN MONEDA + RED.
// coin/network/address son contenido real: no se traducen, igual que platform/machine en WriteUps
const WALLETS = [
  {
    emoji: '💵',
    coin: 'Tether (USDT)',
    network: 'Tron (TRC-20)',
    address: ADDRESSES.tron,
  },
  {
    emoji: '🔵',
    coin: 'USD Coin (USDC)',
    network: 'Polygon',
    address: ADDRESSES.evm,
  },
  {
    emoji: '🟡',
    coin: 'Dai (DAI)',
    network: 'Polygon',
    address: ADDRESSES.evm,
  },
  {
    emoji: '🟠',
    coin: 'Bitcoin BEP20 (BTCB)',
    network: 'BNB Smart Chain (BEP-20)',
    address: ADDRESSES.evm,
  },
]

// 📋 Un ítem de la lista. Tiene su propio estado "copied" para que cada
// botón muestre "Copied!" de forma independiente.
const WalletItem = ({ emoji, coin, network, address }) => {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Si el navegador lo bloquea, igual se puede seleccionar el texto a mano
    }
  }

  return (
    <li className="donations__item">
      <strong>
        {emoji} {coin}
      </strong>
      <span className="badge text-bg-info ms-2">{network}</span>
      <code className="donations__address">{address}</code>
      {/* 🧩 Interpolación: la frase se traduce, pero coin/network viajan como datos reales */}
      <p className="small text-warning mb-2">
        {t('donations.sendOnly', { coin, network })}
      </p>
      <button
        type="button"
        className="btn btn-sm btn-outline-light"
        onClick={handleCopy}
      >
        <i
          className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`}
          aria-hidden="true"
        ></i>
        {copied ? t('donations.copied') : t('donations.copy')}
      </button>
    </li>
  )
}

export const Donations = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <section className="donations text-center section-spacing">
      <h2>{t('donations.title')}</h2>
      <p>{t('donations.intro')}</p>

      <button
        type="button"
        className="btn btn-success btn-lg"
        onClick={() => setIsOpen(true)}
      >
        <i className="bi bi-heart-fill me-2" aria-hidden="true"></i>
        {t('donations.donate')}
      </button>

      {isOpen && (
        <Modal onClose={close} label={t('donations.modalLabel')}>
          <div className="donations__card">
            <button
              type="button"
              className="btn-close btn-close-white donations__close"
              aria-label={t('donations.close')}
              onClick={close}
            ></button>
            <h3 className="h4">{t('donations.chooseNetwork')}</h3>
            <p className="small">{t('donations.doubleCheck')}</p>
            <ul className="donations__list">
              {WALLETS.map((wallet) => (
                <WalletItem
                  key={`${wallet.coin}-${wallet.network}`}
                  {...wallet}
                />
              ))}
            </ul>
          </div>
        </Modal>
      )}
    </section>
  )
}
