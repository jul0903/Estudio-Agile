//Cargamos el Intellisense
/// <reference path="./types/phaser.d.ts" />

//Importamos la configuración del motor
import { buildConfig } from './core/config.js';
//Importamos las escenas
import { examen_av } from './scenes/examen_av.js';
import { uiPrefab } from './ui/uiPrefab.js';

const game = new Phaser.Game
(
    buildConfig({
    // Orden en el que se registran/arrancan
    scenes: [
      // Boot,    // si hay una escena de precarga
      examen_av,
      uiPrefab     // si se lanza luego en paralelo (ya lo veremos)
    ],
  })
);

