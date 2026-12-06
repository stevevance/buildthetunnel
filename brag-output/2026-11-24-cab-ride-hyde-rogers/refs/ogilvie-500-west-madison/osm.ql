[out:json][timeout:60];
(
  way["building"](41.8808,-87.6418,41.8862,-87.6388);
  relation["building"](41.8808,-87.6418,41.8862,-87.6388);
  way["railway"~"rail|platform"](41.8818,-87.6418,41.8862,-87.6390);
  way["public_transport"="platform"](41.8818,-87.6418,41.8862,-87.6390);
);
out geom tags;
