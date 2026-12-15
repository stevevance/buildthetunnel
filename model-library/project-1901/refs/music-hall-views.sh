#!/bin/bash
cd ~/Sites/BuildTheTunnel/brag-output/2026-11-24-cab-ride-hyde-rogers/
node tools/model-views.mjs "$1" model-library/project-1901/project-1901.js buildProject1901 --centre PROJECT_1901_CENTRE \
  01-aerial-se=70,110,330@-81,8,146@45 \
  02-street-front-east=40,1.7,154@-24,11,154@58 \
  03-street-sw=-190,1.7,232@-90,11,150@55 \
  04-terrace-ne=-12,7.4,125@-32,12,20@80 \
  05-aerial-nw=-240,95,30@-81,8,146@45 \
  06-south-elev=-81,13,420@-81,13,150@26 \
  07-west-elev=-330,13,146@-81,13,146@26 \
  08-north-from-monroe=-81,10,52@-81,11,146@70 \
  09-east-elev=170,13,146@-81,13,146@26 2>&1 | grep -v "404\|png$"
