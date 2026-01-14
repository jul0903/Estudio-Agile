import { EVENTS } from "../core/events.js";

export class TreePrefab extends Phaser.Physics.Arcade.Sprite 
{
    constructor(_scene,_tree)
    {
        //posiciones que me da richard: x: 8 y:24
        super(_scene,_tree.posX,_tree.posY,_tree.spriteTag);

        this.scene = _scene;
        this.scene.add.existing(this);
        this.scene.physics.world.enable(this);
        
        this.body.setSize(16,16).setOffset(8,24).setImmovable();
        
        // Zona de interacción
        this.zone = this.scene.add.zone(_tree.posX, _tree.posY).setSize(32,32);
        this.scene.physics.world.enable(this.zone);
        this.zone.body.setImmovable(true);
        this.zone.body.debugBodyColor = 0xffffff;

        this.zone.parentTree = this;

        this.loadAnimations();
        this.anims.play('idle',true);

        this.setDepth(this.y);
    }

   loadAnimations()
   {
        this.anims.create(
        {
            key: 'idle',
            frames:this.anims.generateFrameNumbers('tree', {start:0, end:3}),
            frameRate: 10,
            repeat: -1
        });
    }

    cutDown(){
        if(this.isChopped) return;
        this.isChopped = true;

        this.scene.time.delayedCall(600, () => {
            this.scene.events.emit(EVENTS.ADD_WOOD, 7);

            if(this.zone) this.zone.destroy();
            this.body.enable = false;
            this.destroy();
        });
        console.log("Árbol talado!");
    }

    preUpdate(time,delta)
    {
        super.preUpdate(time, delta);
    }
}