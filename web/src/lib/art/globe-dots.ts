// Land as a field of dots for the homepage globe, worked out once at build time
// from world-atlas: [lon, lat, lon, lat, ...] in whole degrees.
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/land-110m.json' with { type: 'json' };

const topo = worldAtlas as any;
const land = feature(topo, topo.objects.land) as any;
const STEP = 2.6;
const dots: number[] = [];
for (let lat = -58; lat <= 82; lat += STEP) {
  const across = Math.max(1, Math.round((360 * Math.cos((lat * Math.PI) / 180)) / STEP));
  for (let i = 0; i < across; i++) {
    const lon = -180 + (360 * i) / across;
    if (geoContains(land, [lon, lat])) dots.push(Math.round(lon), Math.round(lat));
  }
}
export const landDots = dots;
