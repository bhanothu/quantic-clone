import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  days = '00'; hours = '00'; mins = '00'; secs = '00';
  private timer: any;

  ngOnInit() {
    this.updateCountdown();
    this.timer = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy() { clearInterval(this.timer); }

  updateCountdown() {
    const diff = Math.max(0, new Date('2026-03-08T23:59:59').getTime() - Date.now());
    this.days  = String(Math.floor(diff / 86400000)).padStart(2, '0');
    this.hours = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    this.mins  = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    this.secs  = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
}