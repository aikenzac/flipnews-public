import { useEffect, useState } from "react";

interface CryptoPrice {
    bitcoin: { usd: number; eur: number };
    ethereum: { usd: number; eur: number };
    solana: { usd: number; eur: number };
}

export default function CryptoWidget() {
    const [prices, setPrices] = useState<CryptoPrice | null>(null);

    useEffect(() => {
        fetchPrices();
        const interval = setInterval(fetchPrices, 60000); // 1 min update
        return () => clearInterval(interval);
    }, []);

    async function fetchPrices() {
        try {
            const r = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd,eur");
            if (r.ok) {
                setPrices(await r.json());
            }
        } catch (e) {
            console.error("Crypto Widget Error", e);
        }
    }

    if (!prices) return <div className="widget crypto-widget">Crypto Loading...</div>;

    return (
        <div className="widget crypto-widget" style={{ minWidth: '200px' }}>
            <div style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: '0.5rem' }}>Crypto Market</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 'bold', color: '#f7931a' }}>BTC</span>
                    <span>{prices.bitcoin?.eur.toLocaleString()} €</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 'bold', color: '#627eea' }}>ETH</span>
                    <span>{prices.ethereum?.eur.toLocaleString()} €</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 'bold', color: '#14f195' }}>SOL</span>
                    <span>{prices.solana?.eur.toLocaleString()} €</span>
                </div>
            </div>
        </div>
    );
}
