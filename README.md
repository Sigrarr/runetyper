# Runetyper
https://sigrarr.github.io/runetyper/

## Idea and the main functionality
The purpose of this project is to provide a comfortable way of writing in historical Germanic alphabets, i.e. runic scripts and the Gothic alphabet.

Runetyper converts standard keyboard input to the selected alphabet’s characters. The correspondence between typed keys and characters they produce is meant to be both practical and linguistically justified.

The generated output is Unicode text (UTF-8). The application utilizes Unicode blocks Runic and Gothic.

## Building

```bash
$ esbuild sources/js/main.entry.js --bundle --minify --outfile=assets/app.min.js
$ sass sources/scss/main.scss assets/style.min.css --no-source-map --style=compressed
```

## Licence
Proprietary. Feel free to use this project on the condition that it will be noticed in any published derivative work, with the link to this repository (<https://github.com/Sigrarr/runetyper>) or to the Runetyper GitHub Page (<https://sigrarr.github.io/runetyper/>).
