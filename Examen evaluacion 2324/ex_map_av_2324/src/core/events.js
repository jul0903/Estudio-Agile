/**
 * Tabla centralizada de nombres de eventos del juego.
 * Evita "strings mágicos" repartidos por el código.
 */

export const EVENTS = 
{
    /**
   * Se emite cuando el héroe está creado y listo para usarse en la escena.
   * payload: (hero: Hero)
   *
   * Ejemplo de emisión:
   *   this.game.events.emit(EVENTS.HERO_READY, this.hero);
   */
    HERO_READY: 'hero:ready',

    TOOLS_OBTAINED: '',

    ADD_WOOD: 'wood:add', 
};