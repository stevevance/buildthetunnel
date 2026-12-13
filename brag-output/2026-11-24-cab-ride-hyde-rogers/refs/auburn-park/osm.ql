[out:json][timeout:60];
(
  way["railway"](41.745,-87.648,41.758,-87.636);
  way["public_transport"="platform"](41.745,-87.648,41.758,-87.636);
  way["railway"="platform"](41.745,-87.648,41.758,-87.636);
  way["highway"~"primary|secondary|tertiary|residential|unclassified|service|footway|steps"](41.7495,-87.645,41.7525,-87.638);
  way["building"](41.7495,-87.644,41.7525,-87.639);
  node["railway"~"station|halt"](41.745,-87.648,41.758,-87.636);
  node["public_transport"](41.745,-87.648,41.758,-87.636);
);
out geom tags;
