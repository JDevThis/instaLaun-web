'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const labels = [
  'Dry Cleaning', 'Laundry', 'Ironing', 'Delicate Care',
  'Duvets & Bed Linen', 'Shirts', 'Occasion Wear', 'Curtains',
];

export default function ServiceRibbon() {
  const [paused, setPaused] = useState(false);

  return <section className="service-ribbon" aria-label="Garment care services" data-paused={paused}>
    <div className="ribbon-window">
      <div className="marquee-track" id="service-marquee">
        {[0, 1].map(copy => <ul className="marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {labels.map(label => <li key={label}>{label}<i aria-hidden="true"/></li>)}
        </ul>)}
      </div>
    </div>
    <button className="ribbon-toggle" type="button" aria-controls="service-marquee"
      aria-label={paused ? 'Resume scrolling services' : 'Pause scrolling services'}
      onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
    </button>
  </section>;
}
