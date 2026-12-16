[out:json][timeout:60];
(
  way["building"](41.7335,-87.5405,41.7460,-87.5290);
  way["landuse"](41.7335,-87.5405,41.7460,-87.5290);
  way["highway"]["highway"!~"footway|path|cycleway|steps"](41.7335,-87.5405,41.7460,-87.5290);
  way["leisure"](41.7335,-87.5405,41.7460,-87.5290);
);
out tags geom qt;
