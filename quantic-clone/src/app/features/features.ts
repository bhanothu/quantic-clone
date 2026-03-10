import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class FeaturesComponent {
  stats = [
    { num: '18K+', label: 'Alumni Worldwide' },
    { num: '100+', label: 'Countries' },
    { num: '$22M', label: 'Revenue Generated' },
    { num: '$53.7M', label: 'Valuation' },
  ];

  highlights = [
    { icon: '🎓', title: '18,000+ Alumni in 100+ Countries', desc: 'Global community of high-achievers from Fortune 500 companies and top startups.' },
    { icon: '🤖', title: 'AI-Native Curriculum Engine', desc: 'Proprietary AI builds personalized, gamified learning replacing passive video lectures.' },
    { icon: '💰', title: '$22M in Revenue Generated', desc: 'Proven business model with strong unit economics and a clear path to profitability.' },
    { icon: '📈', title: 'Final Allocation Before Series B', desc: 'Preferential terms ahead of the upcoming Series B, backed by Emerson Collective.' },
    { icon: '🏛️', title: 'Zero-Debt Bachelor\'s Degree', desc: 'Leveraging Pell Grants to offer accredited degrees at zero cost.' },
  ];
}