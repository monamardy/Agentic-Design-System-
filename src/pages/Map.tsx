import { useState } from 'react';
import { IconButton, MapPricePin, MapStayCard, SearchBar } from '../components';
import { DeviceFrame } from './DeviceFrame';
import { MapDrawing } from './MapDrawing';

// 04 Map (Figma 121:5670), built from docs/patterns.md. The map drawing uses the map/* tokens (MapDrawing).
const stays = [
  { name: 'Wadi view cabin', pin: 'wadi', description: 'Cabin, 1 bedroom', rating: '4.90', reviews: '63', price: 'AED 980', total: 'AED 3,320 total', imageSrc: '/photos/425bb6bd.jpg'},
  { name: 'Bayt Al Bahr', pin: 'bayt', description: 'Villa, 3 bedrooms', rating: '4.92', reviews: '86', price: 'AED 1,850', total: 'AED 6,090 total', imageSrc: '/photos/e0584b41.jpg'},
  { name: 'Cove house', pin: 'cove', description: 'Beach house, 2 bedrooms', rating: '4.85', reviews: '41', price: 'AED 1,240', total: 'AED 4,150 total', imageSrc: '/photos/614b9eea.jpg'},
  { name: 'Palm courtyard house', pin: 'palm', description: 'Heritage house, 4 bedrooms', rating: '4.81', reviews: '120', price: 'AED 1,420', total: 'AED 4,710 total', imageSrc: '/photos/8fc9c3f9.jpg'},
  { name: 'Liwa dune camp', pin: 'dune', description: 'Desert camp, 2 tents', rating: '4.88', reviews: '52', price: 'AED 1,150', total: 'AED 3,740 total', imageSrc: '/photos/06fa1de4.jpg'},
];

export function Map() {
  const [selected, setSelected] = useState(1);
  const current = stays[selected];
  return (
    <DeviceFrame current="#map">
      <div className="map">
        <MapDrawing className="map__drawing" />
        <span className="map__label map__label--dibba">Dibba</span>
        <span className="map__label map__label--wadi-khab">Wadi Al Khab</span>
        <span className="map__label map__label--gulf">Gulf of Oman</span>

        <div className="map__search">
          <SearchBar />
        </div>

        {stays.map((s, i) => (
          <MapPricePin
            key={s.name}
            className={`map__pin map__pin--${s.pin}`}
            price={s.price}
            selected={i === selected}
            aria-label={`${s.name}, ${s.price}`}
            onClick={() => setSelected(i)}
          />
        ))}

        <div className="map__recentre">
          <IconButton icon="compass-01" label="Recentre map" />
        </div>

        <div className="map__card">
          <MapStayCard
            name={current.name}
            description={current.description}
            rating={current.rating}
            reviews={current.reviews}
            price={current.price}
            total={current.total}
            imageSrc={current.imageSrc}
          />
        </div>
      </div>
    </DeviceFrame>
  );
}
