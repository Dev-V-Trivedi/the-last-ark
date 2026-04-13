'use client';

import { useEffect } from 'react';
import img2 from '../img-2.png';
import img3 from '../img-3.png';
import img4_1 from '../img-4-1.png';
import img4_2 from '../img-4-2.png';
import img4_3 from '../img-4-3.png';
import img4_4 from '../img-4-4.png';
import img4_5 from '../img-4-5.png';
import img5 from '../img-5.png';

const features = [
  {
    title: 'Real-Time Strategy',
    icon: 'STR',
    desc: 'Command formations, reroute supply lines, and pivot tactics in live ocean combat.'
  },
  {
    title: '100+ Warships',
    icon: 'FLT',
    desc: 'Assemble a deadly navy from destroyers to carriers with unique battlefield roles.'
  },
  {
    title: 'GVG Legion War',
    icon: 'GVG',
    desc: 'Lead your legion into synchronized assaults where timing and alliances decide victory.'
  },
  {
    title: 'Cross-Server PVP',
    icon: 'PVP',
    desc: 'Defeat elite admirals from every ocean region in high-stakes seasonal wars.'
  },
  {
    title: 'Team PVE Raids',
    icon: 'RAI',
    desc: 'Coordinate multi-fleet maneuvers to dismantle leviathan-class threats and bosses.'
  },
  {
    title: 'Global Leaderboard',
    icon: 'GLB',
    desc: 'Rise through world rankings and earn gold-tier prestige for your naval empire.'
  }
];

const fleet = [
  {
    name: 'Destroyer',
    className: 'Vanguard Hunter',
    spec: 'High-speed torpedo strikes and anti-submarine precision.'
  },
  {
    name: 'Cruiser',
    className: 'Balanced Artillery',
    spec: 'Adaptive mid-range fire support and escort resilience.'
  },
  {
    name: 'Battleship',
    className: 'Siege Titan',
    spec: 'Heavy-caliber dominance built for frontal assault.'
  },
  {
    name: 'Submarine',
    className: 'Silent Predator',
    spec: 'Stealth insertion and devastating deep-water ambush.'
  },
  {
    name: 'Carrier',
    className: 'Air Command',
    spec: 'Deploy fighter wings and control the battlefield from range.'
  },
  {
    name: 'Fighter',
    className: 'Sky Spear',
    spec: 'Rapid intercept patterns and precision strike coverage.'
  }
];

const webshopUrl = 'https://wepay.sgamez.com/';
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.strategy.pubgsurvivalbattleshipmmo';
const appStoreSearchUrl = 'https://apps.apple.com/us/search?term=The%20Last%20Ark%20Survive%20the%20Sea';

const shots = [
  { label: 'Tactical Map Interface', image: img4_1 },
  { label: 'Stormfront Fleet Clash', image: img4_2 },
  { label: 'Legion Assault Deployment', image: img4_3 },
  { label: 'Carrier Flight Deck', image: img4_4 },
  { label: 'Submarine Ambush Zone', image: img4_5 },
  { label: 'Global Leaderboard Hall', image: img5 }
];

const doctrine = [
  {
    title: 'Carrier Command Loop',
    detail: 'Carrier builds revolve around equipment, aircraft, submarines, geniuses, route decorations, and chips working together.'
  },
  {
    title: 'UAV And Set Effects',
    detail: 'UAVs can be mounted on aircraft, and same-set combinations unlock stronger set effects and fleet buffs.'
  },
  {
    title: 'Warship Mastery',
    detail: 'T5 warships unlock mastery builds that add new attack patterns and skills through shell, firepower, and special modules.'
  },
  {
    title: 'CIWS Defense',
    detail: 'Golden-quality carriers unlock CIWS systems with energy shields, interception devices, and tactical devices for counterplay.'
  }
];

export default function Page() {
  useEffect(() => {
    const canvas = document.getElementById('ocean-canvas');
    const ctx = canvas?.getContext('2d');

    if (!canvas || !ctx) {
      return undefined;
    }

    let raf = 0;
    let width = 0;
    let height = 0;
    let waveTime = 0;

    const raindrops = Array.from({ length: 130 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 8 + Math.random() * 18,
      speed: 0.003 + Math.random() * 0.01,
      drift: -0.002 - Math.random() * 0.005,
      alpha: 0.12 + Math.random() * 0.2
    }));

    const sprays = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: 0.65 + Math.random() * 0.28,
      r: 0.8 + Math.random() * 2,
      speed: 0.0008 + Math.random() * 0.002,
      alpha: 0.14 + Math.random() * 0.22
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * Math.min(window.devicePixelRatio, 2);
      canvas.height = height * Math.min(window.devicePixelRatio, 2);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(Math.min(window.devicePixelRatio, 2), 0, 0, Math.min(window.devicePixelRatio, 2), 0, 0);
    };

    const drawWaveBand = (baseY, amp, freq, speed, fill) => {
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 8) {
        const y =
          baseY +
          Math.sin(x * freq + waveTime * speed) * amp +
          Math.sin(x * freq * 1.7 + waveTime * speed * 1.3) * (amp * 0.35);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const drawWarship = () => {
      const shipY = height * 0.58 + Math.sin(waveTime * 0.8) * 3;
      const shipX = width * 0.52;

      ctx.save();
      ctx.translate(shipX, shipY);
      ctx.scale(Math.max(width / 1500, 0.65), Math.max(width / 1500, 0.65));
      ctx.globalAlpha = 0.9;

      const hull = ctx.createLinearGradient(-180, 0, 180, 0);
      hull.addColorStop(0, 'rgba(3, 12, 22, 0.95)');
      hull.addColorStop(1, 'rgba(5, 18, 30, 0.6)');

      ctx.beginPath();
      ctx.moveTo(-210, 16);
      ctx.lineTo(-130, 0);
      ctx.lineTo(120, 0);
      ctx.lineTo(200, 20);
      ctx.lineTo(170, 40);
      ctx.lineTo(-220, 40);
      ctx.closePath();
      ctx.fillStyle = hull;
      ctx.fill();

      ctx.fillStyle = 'rgba(15, 35, 52, 0.6)';
      ctx.fillRect(-40, -30, 95, 35);
      ctx.fillRect(15, -55, 40, 25);
      ctx.fillRect(70, -20, 28, 20);

      ctx.fillStyle = 'rgba(0, 212, 255, 0.58)';
      ctx.fillRect(-8, -22, 8, 6);
      ctx.fillRect(4, -22, 8, 6);
      ctx.fillRect(16, -22, 8, 6);

      ctx.restore();
    };

    const render = () => {
      waveTime += 0.02;

      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#02070f');
      bg.addColorStop(0.45, '#061221');
      bg.addColorStop(1, '#071f35');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(8, 33, 52, 0.16)';
      for (let i = 0; i < 8; i += 1) {
        const cloudW = 280 + i * 50;
        const cloudX = (Math.sin(waveTime * 0.18 + i) * 0.5 + 0.5) * (width + cloudW) - cloudW;
        const cloudY = 90 + i * 18;
        ctx.beginPath();
        ctx.ellipse(cloudX, cloudY, cloudW, 42, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      drawWaveBand(height * 0.62, 14, 0.013, 2, 'rgba(7, 44, 70, 0.55)');
      drawWaveBand(height * 0.67, 16, 0.01, 1.6, 'rgba(7, 59, 93, 0.58)');
      drawWaveBand(height * 0.73, 20, 0.009, 1.1, 'rgba(4, 72, 119, 0.72)');

      drawWarship();

      for (const drop of raindrops) {
        drop.y += drop.speed;
        drop.x += drop.drift;

        if (drop.y > 1.08 || drop.x < -0.05) {
          drop.y = -0.08;
          drop.x = Math.random() * 1.05;
        }

        const x = drop.x * width;
        const y = drop.y * height;
        ctx.strokeStyle = `rgba(153, 234, 255, ${drop.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 4, y + drop.len);
        ctx.stroke();
      }

      for (const spray of sprays) {
        spray.y -= spray.speed;
        if (spray.y < 0.57) {
          spray.y = 0.77 + Math.random() * 0.2;
          spray.x = Math.random();
        }

        ctx.fillStyle = `rgba(157, 244, 255, ${spray.alpha})`;
        ctx.beginPath();
        ctx.arc(spray.x * width, spray.y * height, spray.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const vignette = ctx.createRadialGradient(width * 0.5, height * 0.35, width * 0.16, width * 0.5, height * 0.35, width * 0.68);
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.58)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      raf = window.requestAnimationFrame(render);
    };

    resize();
    render();

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    const elements = document.querySelectorAll('[data-reveal]');
    elements.forEach((el) => reveal.observe(el));

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      reveal.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <main className="site-shell">
      <section className="hero" id="hero">
        <canvas id="ocean-canvas" aria-hidden="true" />
        <div className="hero-fog" />
        <div className="hero-content" data-reveal>
          <p className="kicker">Official Global Command</p>
          <h1 className="hero-title">THE LAST ARK</h1>
          <p className="hero-sub">Survive the Sea - Command. Conquer. Endure.</p>
          <div className="hero-cta">
            <a href={googlePlayUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Download on Google Play</a>
            <a href={appStoreSearchUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">App Store</a>
          </div>
        </div>
        <a href="#lore" className="scroll-indicator" aria-label="Scroll to lore section">
          <span />
          <span />
        </a>
      </section>

      <section className="section lore" id="lore">
        <div className="container lore-grid">
          <article data-reveal>
            <p className="kicker">Lore Transmission</p>
            <h2>The Ocean Claimed the Old World</h2>
            <p>
              Decades after the Collapse Tide swallowed nations whole, fractured fleets now battle across drowned capitals.
              You are one of the last admirals of the Ark Coalition, tasked with reclaiming supply routes, safeguarding
              survivors, and outmaneuvering iron-fisted warlords born from the abyss.
            </p>
            <p>
              Every storm hides an ambush. Every horizon hides a kingdom. Every decision writes the future of humanity.
            </p>
          </article>
          <div
            className="lore-map"
            data-reveal
            style={{
              backgroundImage: `linear-gradient(140deg, rgba(10, 74, 122, 0.25), rgba(1, 16, 32, 0.9)), url(${img2.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="map-core" />
            <div className="map-grid" />
            <div className="map-marker marker-a" />
            <div className="map-marker marker-b" />
            <div className="map-marker marker-c" />
          </div>
        </div>
      </section>

      <section className="section features" id="features">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Battle Systems</p>
            <h2>Strategic Depth At Every Tide</h2>
          </div>
          <div className="feature-grid">
            {features.map((item) => (
              <article className="feature-card" key={item.title} data-reveal>
                <span className="feature-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section fleet" id="fleet">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Fleet Catalogue</p>
            <h2>Build A Navy For Every Warfront</h2>
          </div>
          <div className="fleet-strip" data-reveal>
            {fleet.map((ship) => (
              <article className="ship-card" key={ship.name}>
                <div className="ship-silhouette" aria-hidden="true" />
                <h3>{ship.name}</h3>
                <p className="ship-class">{ship.className}</p>
                <p>{ship.spec}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section doctrine" id="strategy">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Command Doctrine</p>
            <h2>Strategy Notes That Match The Game Systems</h2>
          </div>
          <div className="doctrine-grid">
            {doctrine.map((item) => (
              <article key={item.title} className="doctrine-card" data-reveal>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <div className="page-actions" data-reveal>
            <a className="btn btn-primary" href="/strategy">Open Strategy Hub</a>
            <a className="btn btn-secondary" href={webshopUrl} target="_blank" rel="noreferrer">Open Webshop</a>
          </div>
        </div>
      </section>

      <section className="section gameplay" id="gameplay">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Live Combat</p>
            <h2>See The Storm Unfold</h2>
          </div>
          <div className="trailer" data-reveal>
            <div
              className="trailer-placeholder"
              style={{
                backgroundImage: `linear-gradient(170deg, rgba(8, 22, 37, 0.55), rgba(2, 10, 18, 0.78)), url(${img3.src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <span>Gameplay Showcase</span>
              <p>Generated visual now active. Replace with trailer embed when ready.</p>
            </div>
          </div>
          <div className="shot-grid">
            {shots.map((shot) => (
              <article
                key={shot.label}
                className="shot-card"
                data-reveal
                style={{
                  backgroundImage: `linear-gradient(150deg, rgba(9, 44, 68, 0.38), rgba(3, 14, 24, 0.74)), url(${shot.image.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="shot-overlay" />
                <p>{shot.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section download" id="download">
        <div className="container download-wrap" data-reveal>
          <p className="kicker">Ready For Deployment</p>
          <h2>Your Fleet Awaits, Admiral.</h2>
          <div className="hero-cta">
            <a href={googlePlayUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Google Play</a>
            <a href={appStoreSearchUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">App Store</a>
          </div>
          <div className="stats-row">
            <div>
              <h3>2M+</h3>
              <p>Admirals Worldwide</p>
            </div>
            <div>
              <h3>4.7/5</h3>
              <p>Player Rating</p>
            </div>
            <div>
              <h3>★★★★☆</h3>
              <p>Sea Command Verified</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="footer">
        <div className="container footer-grid">
          <div>
            <h3 className="logo">THE LAST ARK</h3>
            <p>Command the remnants. Defend the horizon.</p>
          </div>
          <nav>
            <a href="#lore">Lore</a>
            <a href="#features">Features</a>
            <a href="#fleet">Fleet</a>
            <a href="/carrier">Carrier</a>
            <a href="/strategy">Strategy</a>
            <a href={webshopUrl} target="_blank" rel="noreferrer">Webshop</a>
            <a href="#gameplay">Gameplay</a>
            <a href="#download">Download</a>
          </nav>
          <div className="footer-social">
            <a href="#" aria-label="Discord">DS</a>
            <a href="#" aria-label="YouTube">YT</a>
            <a href="#" aria-label="Instagram">IG</a>
          </div>
        </div>
        <p className="credit">Built by Hikari Webworks</p>
      </footer>
    </main>
  );
}
