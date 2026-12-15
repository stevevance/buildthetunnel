[out:json][timeout:30];
(
  way["building"](41.8780,-87.6345,41.8800,-87.6315);
  way["highway"~"^(primary|secondary|tertiary|residential|unclassified|service|footway)$"](41.8780,-87.6345,41.8800,-87.6315);
  node["natural"="tree"](41.8780,-87.6345,41.8800,-87.6315);
);
out geom tags;
