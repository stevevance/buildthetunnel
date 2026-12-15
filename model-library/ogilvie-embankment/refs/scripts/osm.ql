[out:json][timeout:60];
(
  way["railway"~"^(rail|abandoned|disused)$"](41.8835,-87.6640,41.9050,-87.6380);
  way["highway"~"^(primary|secondary|tertiary|residential|unclassified)$"]["name"](41.8835,-87.6640,41.9050,-87.6380);
);
out tags geom;
