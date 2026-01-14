/**
* Constantes globales del juego.
* No dependen de Phaser ni de instancias específicas.
* Son valores inmutables que describen el "mundo" del juego.
*/

export const GAME_SIZE = 
{
    WIDTH: 960,
    HEIGHT: 540
};

/*export const LEVEL_SIZE = 
{
    LEVEL1_WIDTH: 1280,  // 40 * 32
    LEVEL1_HEIGHT: 800   // 25 * 32
};*/

export const PHYSICS = 
{
    TYPE:'arcade',
    GRAVITY: 0,
    DEBUG: true
};

export const STUDENT = 
{
    SPEED: 150
};


export const RENDER = 
{
    PIXEL_ART: true
};

export const SCALE = 
{
    MODE: 'FIT',                // Phaser.Scale.FIT
    AUTO_CENTER: 'CENTER_BOTH', // Phaser.Scale.CENTER_BOTH
    ZOOM: 1                     //Para pixelart: escala lógica x2 sin deformar
}

export const UI = {
    FONT: 'UIFont',
    COLORS: {
        DEFAULT: 0xffffff, // Blanco
        ERROR: 0xff0000,   // Rojo (para "te falta madera")
        BLACK: 0x000000
    },
    TEXT_SIZE: 12
};