#!/bin/bash
# Proredi pune modele za igru: proredi-sve.sh <folder sa punim .bin> <template/modeli>
cd "$(dirname "$0")"
while read ime broj; do [ -f "$1/$ime.bin" ] && echo "$1/$ime.bin $2/$ime.bin $broj"; done <<L | xargs -P 8 -L 1 node proredi.mjs
carobnica 92000
hajduk 88000
vitez 92000
kljucar 80000
ala 100000
straza 72000
paucara 62000
jelen 62000
grobna 42000
trol 42000
utvara 34000
vila 40000
kostur 32000
strelac 33000
pauk 13000
kovceg 36000
bure 11000
sarkofag 14000
klupa 9000
kandelabar 9000
kavez 13000
resetka 16000
stub 12000
stubic 8000
svece 8000
fenjer 8000
baklja 5500
nadgrobnik 6500
lobanje 7000
kosturLezi 8000
kristali 9000
kamen1 4500
kamen2 5000
kamen3 4000
panj 5000
paprat 5000
gljive 4000
sljunak 1800
stalagmit 6000
stablo1 11000
stablo2 11000
suvo 9000
karika 420
kuka 2200
L
