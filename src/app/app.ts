
import {
  Component,
  signal,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  inject
} from '@angular/core';

import { RouterOutlet } from '@angular/router';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  r: number;
  c: string;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  life: number;
  c: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy {

  protected readonly title = signal('Pradeep');

  private host = inject(ElementRef<HTMLElement>);

  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private ambient!: HTMLElement;

  private width = 0;
  private height = 0;
  private dpr = 1;

  private particles: Particle[] = [];
  private confetti: Confetti[] = [];

  private target = new Date(2027, 0, 1, 0, 0, 0).getTime();

  private countdownTimer: number | undefined;
  private toastTimer: number | undefined;
  private celebrationTimer: number | undefined;
  private animationFrame: number | undefined;

  private timeoutIds: number[] = [];

  private observer?: IntersectionObserver;
  private celebrateButton?: HTMLElement;
  private wishButton?: HTMLElement;
  private documentVisible = true;

  private readonly palette = [
    '#d8ff65',
    '#ffffff',
    '#a99aff',
    '#ff9acb',
    '#75e7d2'
  ];

  private readonly palettes: Record<string, string[]> = {
    classic: ['#d8ff65', '#ffffff', '#a99aff', '#ff9acb', '#75e7d2'],
    sunset: ['#ff9a5c', '#ffd166', '#ff5c7a', '#ff7ab8', '#fff0b8'],
    ocean: ['#5cd6ff', '#75e7d2', '#4a7dff', '#a8f0ff', '#ffffff'],
    candy: ['#ff9acb', '#fff0a8', '#c79aff', '#ffc4e1', '#ffffff'],
    rainbow: ['#ff5c5c', '#ffb35c', '#d8ff65', '#5cd6ff', '#c79aff']
  };

  private fireworksColors = [...this.palettes['classic']];
  private confettiColors = [...this.palettes['classic']];

  ngAfterViewInit(): void {
    this.initializeRevealAnimation();
    this.initializeAmbientLight();
    this.initializeCountdown();
    this.initializeFireworks();
    this.initializeButtons();
    this.initializePalettePicker();
    this.initializeCelebrationLoop();
  }

  // Color theme swatches for fireworks and confetti
  private initializePalettePicker(): void {

    const swatches =
      this.host.nativeElement.querySelectorAll('.swatch');

    swatches.forEach((swatch: Element) => {

      swatch.addEventListener('click', () => {

        const name =
          (swatch as HTMLElement).dataset['palette'] || 'classic';

        this.fireworksColors = [...this.palettes[name]];
        this.confettiColors = [...this.palettes[name]];

        swatches.forEach((other: Element) => {
          other.classList.remove('is-active');
        });

        swatch.classList.add('is-active');

        this.showToast('Color theme changed ✨');

      });

    });

  }

  // Continuous celebration: fireworks and confetti on repeat
  private initializeCelebrationLoop(): void {

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.celebrationTimer = window.setInterval(() => {

      if (!this.documentVisible || !this.ctx) return;

      for (let i = 0; i < 2; i++) {

        this.addTimeout(() => {

          this.burst(
            this.width * (0.1 + Math.random() * 0.8),
            this.height * (0.12 + Math.random() * 0.5),
            40
          );

        }, i * 40);

      }

      this.burstConfetti();

    }, 50);

  }

  // Smooth text and section reveal animation
  private initializeRevealAnimation(): void {

    const revealItems =
      this.host.nativeElement.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {

      this.observer = new IntersectionObserver(
        entries => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add('visible');

              this.observer?.unobserve(entry.target);

            }

          });

        },
        { threshold: 0.12 }
      );

      revealItems.forEach((item: Element) => {
        this.observer?.observe(item);
      });

    } else {

      revealItems.forEach((item: Element) => {
        item.classList.add('visible');
      });

    }
  }

  // Ambient light follows mouse pointer
  private initializeAmbientLight(): void {

    this.ambient =
      this.host.nativeElement.querySelector('#ambient')!;

    if (!this.ambient) return;

    window.addEventListener(
      'pointermove',
      this.handlePointerMove,
      { passive: true }
    );

  }

  private handlePointerMove = (event: PointerEvent): void => {

    if (!this.ambient) return;

    this.ambient.style.left = `${event.clientX}px`;
    this.ambient.style.top = `${event.clientY}px`;

  };

  // New Year countdown
  private initializeCountdown(): void {

    this.updateCountdown();

    this.countdownTimer = window.setInterval(() => {
      this.updateCountdown();
    }, 1000);

  }

  private pad(value: number, size = 2): string {
    return String(value).padStart(size, '0');
  }

  private updateCountdown(): void {

    const left = Math.max(0, this.target - Date.now());

    const days = Math.floor(left / 86400000);

    const hours = Math.floor(
      (left % 86400000) / 3600000
    );

    const minutes = Math.floor(
      (left % 3600000) / 60000
    );

    const seconds = Math.floor(
      (left % 60000) / 1000
    );

    this.setText('#days', this.pad(days, 3));
    this.setText('#hours', this.pad(hours));
    this.setText('#minutes', this.pad(minutes));
    this.setText('#seconds', this.pad(seconds));

    if (left === 0) {

      this.setText(
        '.count-label',
        'Welcome to 2027 — make it unforgettable!'
      );

      if (this.countdownTimer !== undefined) {
        window.clearInterval(this.countdownTimer);
        this.countdownTimer = undefined;
      }

    }

  }

  private setText(selector: string, value: string): void {

    const element =
      this.host.nativeElement.querySelector(selector);

    if (element) {
      element.textContent = value;
    }

  }

  // Canvas fireworks initialization
  private initializeFireworks(): void {

    this.canvas =
      this.host.nativeElement.querySelector('#fx')!;

    if (!this.canvas) return;

    const context = this.canvas.getContext('2d');

    if (!context) return;

    this.ctx = context;

    this.resizeCanvas();

    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    this.animateFireworks();

    this.addTimeout(() => {
      this.burst(
        this.width * 0.5,
        this.height * 0.25,
        55
      );
    }, 900);

  }

  private handleResize = (): void => {
    this.resizeCanvas();
  };

  private handleVisibilityChange = (): void => {
    this.documentVisible = !document.hidden;

    if (!this.documentVisible) {
      if (this.animationFrame !== undefined) {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = undefined;
      }
      return;
    }

    if (this.ctx && this.animationFrame === undefined) {
      this.animateFireworks();
    }
  };

  // Create confetti pieces spreading across the screen
  private burstConfetti(): void {

    const count = 24;

    for (let i = 0; i < count; i++) {

      const fromLeft = i % 2 === 0;

      const originX = fromLeft
        ? this.width * -0.02
        : this.width * 1.02;

      const angle = (fromLeft ? -0.35 : Math.PI + 0.35)
        + (Math.random() * 0.7 - 0.35);

      const speed = Math.random() * 14 + 9;

      this.confetti.push({

        x: originX,
        y: this.height * (0.62 + Math.random() * 0.2),

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 6,

        w: Math.random() * 6 + 5,
        h: Math.random() * 4 + 8,

        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,

        life: 1,

        c: this.confettiColors[
          Math.floor(Math.random() * this.confettiColors.length)
        ]

      });

    }

  }

  private resizeCanvas(): void {

    if (!this.canvas || !this.ctx) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;

    this.ctx.setTransform(
      this.dpr,
      0,
      0,
      this.dpr,
      0,
      0
    );

  }

  // Create fireworks particles
  private burst(
    x: number,
    y: number,
    count = 90
  ): void {

    for (let i = 0; i < count; i++) {

      const angle = Math.random() * Math.PI * 2;

      const speed = Math.random() * 5 + 1.2;

      this.particles.push({

        x,
        y,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        life: 1,

        r: Math.random() * 2 + 0.7,

        c: this.fireworksColors[
          Math.floor(Math.random() * this.fireworksColors.length)
        ]

      });

    }

  }

  // Animate fireworks
  private animateFireworks = (): void => {

    if (!this.ctx) return;

    this.ctx.clearRect(
      0,
      0,
      this.width,
      this.height
    );

    this.particles = this.particles.filter(
      particle => particle.life > 0
    );

    this.confetti = this.confetti.filter(
      piece => piece.life > 0 && piece.y <= this.height + 40
    );

    for (const p of this.particles) {

      p.x += p.vx;
      p.y += p.vy;

      p.vy += 0.045;
      p.vx *= 0.986;

      p.life -= 0.012;

      this.ctx.globalAlpha = Math.max(0, p.life);

      this.ctx.fillStyle = p.c;

      this.ctx.beginPath();

      this.ctx.arc(
        p.x,
        p.y,
        p.r,
        0,
        Math.PI * 2
      );

      this.ctx.fill();

    }

    for (const piece of this.confetti) {

      piece.x += piece.vx;
      piece.y += piece.vy;

      piece.vy += 0.16;
      piece.vx *= 0.99;
      piece.vy *= 0.995;

      piece.rot += piece.vr;

      piece.life -= 0.004;

      this.ctx.save();

      this.ctx.globalAlpha = Math.max(0, piece.life);
      this.ctx.translate(piece.x, piece.y);
      this.ctx.rotate(piece.rot);

      this.ctx.fillStyle = piece.c;

      this.ctx.beginPath();

      this.ctx.ellipse(
        0,
        0,
        piece.w / 2,
        piece.h / 2 * Math.abs(Math.cos(piece.rot * 1.7)),
        0,
        0,
        Math.PI * 2
      );

      this.ctx.fill();

      this.ctx.restore();

    }

    this.ctx.globalAlpha = 1;

    this.animationFrame =
      requestAnimationFrame(this.animateFireworks);

  };

  // Celebrate button
  private celebrate(): void {

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.showToast('Here’s to a brilliant 2027! ✨');
      return;
    }

    this.burstConfetti();

    for (let i = 0; i < 7; i++) {

      this.addTimeout(() => {

        this.burst(
          this.width * (0.08 + Math.random() * 0.84),
          this.height * (0.12 + Math.random() * 0.55),
          75
        );

      }, i * 150);

    }

    this.showToast('Here’s to a brilliant 2027! ✨');

  }

  // Button event listeners
  private initializeButtons(): void {

    this.celebrateButton =
      this.host.nativeElement.querySelector('#celebrate');

    this.wishButton =
      this.host.nativeElement.querySelector('#wish');

    this.celebrateButton?.addEventListener(
      'click',
      this.handleCelebrate
    );

    this.wishButton?.addEventListener(
      'click',
      this.handleWish
    );

  }

  private handleCelebrate = (): void => {
    this.celebrate();
  };

  private handleWish = async (): Promise<void> => {

    const message =
      'Happy New Year 2027! May this year bring new hopes, happiness, good health and success. Best wishes, Pradeep Sahani.';

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
      } else if (!this.copyWithFallback(message)) {
        throw new Error('Clipboard access is unavailable');
      }

      this.showToast(
        'New Year wish copied — share the good vibes!'
      );

    } catch {
      this.showToast(`Copy unavailable: ${message}`);

    }

  };

  private copyWithFallback(message: string): boolean {
    const textarea = document.createElement('textarea');
    textarea.value = message;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  }

  // Display notification
  private showToast(message: string): void {

    const toast =
      this.host.nativeElement.querySelector('#toast');

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add('show');

    if (this.toastTimer !== undefined) {
      window.clearTimeout(this.toastTimer);
    }

    this.toastTimer = window.setTimeout(() => {

      toast.classList.remove('show');

    }, 2600);

  }

  // Manage animation timeouts
  private addTimeout(
    callback: () => void,
    delay: number
  ): void {

    const id = window.setTimeout(callback, delay);

    this.timeoutIds.push(id);

  }

  // Clean up resources when component is destroyed
  ngOnDestroy(): void {

    this.observer?.disconnect();

    this.host.nativeElement
      .querySelectorAll('.swatch')
      .forEach((swatch: Element) => {
        swatch.replaceWith(swatch.cloneNode(true));
      });

    window.removeEventListener(
      'pointermove',
      this.handlePointerMove
    );

    window.removeEventListener(
      'resize',
      this.handleResize
    );

    document.removeEventListener(
      'visibilitychange',
      this.handleVisibilityChange
    );

    this.celebrateButton?.removeEventListener(
      'click',
      this.handleCelebrate
    );

    this.wishButton?.removeEventListener(
      'click',
      this.handleWish
    );

    if (this.countdownTimer !== undefined) {
      window.clearInterval(this.countdownTimer);
    }

    if (this.celebrationTimer !== undefined) {
      window.clearInterval(this.celebrationTimer);
    }

    if (this.toastTimer !== undefined) {
      window.clearTimeout(this.toastTimer);
    }

    if (this.animationFrame !== undefined) {
      cancelAnimationFrame(this.animationFrame);
    }

    this.confetti = [];

    this.timeoutIds.forEach(id => {
      window.clearTimeout(id);
    });

  }

}
