const labels = [
  'Dry Cleaning', 'Laundry', 'Ironing', 'Delicate Care',
  'Duvets & Bed Linen', 'Shirts', 'Occasion Wear', 'Curtains',
];

export default function ServiceRibbon() {
  return <section className="service-ribbon" aria-label="Garment care services">
    <div className="ribbon-window">
      <div className="marquee-track" id="service-marquee">
        {[0, 1].map(copy => <ul className="marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {labels.map(label => <li key={label}>{label}<i aria-hidden="true"/></li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}
