import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Bookmark } from 'lucide-react';
import '../components/components.css';

export function InsightView() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="animate-entrance" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '4rem' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-accent-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tax Optimization</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> 4 min read</span>
      </div>

      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1rem', letterSpacing: '-0.025em' }}>
        Tax-Loss Harvesting: Offsetting Your Short-Term Capital Gains
      </h1>
      
      <p style={{ fontSize: '1.125rem', color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
        As the financial year end approaches, utilizing unrealized losses to offset your realized short-term gains can significantly reduce your tax liability. Here is the mathematical breakdown of how to execute this strategy.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '2rem' }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: '1px solid var(--color-border)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-main)' }}>
          <Bookmark size={16} /> Save
        </button>
        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: '1px solid var(--color-border)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-main)' }}>
          <Share2 size={16} /> Share
        </button>
      </div>

      <div style={{ fontSize: '1.125rem', color: 'var(--color-text-main)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <p>
          Tax-loss harvesting involves selling securities at a loss to offset a capital gains tax liability. This strategy is most commonly used to offset short-term capital gains, which are typically taxed at a higher rate (15% for equities) than long-term gains.
        </p>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '1rem' }}>The Mechanism</h3>
        <p>
          Suppose you realized a short-term capital gain of ₹1,00,000 this financial year. This results in a direct tax liability of ₹15,000 (excluding cess and surcharge). If you simultaneously hold a separate position with an unrealized loss of ₹40,000, you can liquidate that losing position.
        </p>
        <p>
          By realizing the ₹40,000 loss, your net short-term capital gain drops to ₹60,000. Your new tax liability is now ₹9,000—saving you ₹6,000 in immediate cash outflow.
        </p>

        <div style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-accent-blue)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', marginTop: '1rem', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>Important Caveat: Wash Sales</h4>
          <p style={{ fontSize: '1rem' }}>While India does not currently have a strict "wash sale" rule (which prevents you from buying back the exact same asset immediately after selling it at a loss to claim the tax benefit), it is best practice to reallocate the funds into a correlated but distinct asset (like a different Nifty 50 index fund) to maintain market exposure while solidifying the tax loss.</p>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '1rem' }}>Execution Deadline</h3>
        <p>
          To claim these losses for the current assessment year, the liquidation must clear your demat account before market close on March 31st. Given T+1 settlement cycles, trades should ideally be executed no later than March 29th.
        </p>
      </div>
    </div>
  );
}
