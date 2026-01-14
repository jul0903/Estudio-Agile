import { GAME_SIZE } from '../core/constants.js';
import { Student } from '../entities/Student.js';
import { TreePrefab } from '../entities/treePrefab.js';
import { EVENTS } from "../core/events.js";
import { npcPrefab } from '../entities/npcPrefab.js';


export class examen_av extends Phaser.Scene
{
    constructor()
    {
        super({key:'examen_av'});
    }

    preload()
    { //Carga assets en memoria
        this.cameras.main.setBackgroundColor("112");
        
        this.load.setPath('../assets/sprites');
        this.load.image('pozo','spr_pozo.png');
        this.load.image('monumento','spr_richards_glory.png');
        
        this.load.spritesheet('student','spr_student.png',
        {frameWidth:96,frameHeight:64});
        this.load.spritesheet('tree','spr_deco_tree_02_strip4.png',
        {frameWidth:28,frameHeight:43});
        this.load.spritesheet('npc','spr_NPC.png',
        {frameWidth:96,frameHeight:64});
        this.load.spritesheet('UI','spr_UI.png',
        {frameWidth:16,frameHeight:16});
        this.load.spritesheet('counters','spr_counters.png',
        {frameWidth:16,frameHeight:16});
        this.load.spritesheet('cofre','spr_cofre.png',
        {frameWidth:16,frameHeight:22});
        this.load.spritesheet('tienda','spr_shop.png',
        {frameWidth:64,frameHeight:96});
        this.load.spritesheet('weat','spr_weat.png',
        {frameWidth:16,frameHeight:20});
        this.load.spritesheet('cow','spr_deco_cow_strip4.png',
        {frameWidth:32,frameHeight:32});
        this.load.spritesheet('pig','spr_deco_pig_01_strip4.png',
        {frameWidth:32,frameHeight:32});
        this.load.spritesheet('chicken','spr_deco_chicken_01_strip4.png',
        {frameWidth:32,frameHeight:32});

        
        this.load.setPath('../assets/tilesets');
        this.load.image('tileset_sunnysideworld_16px','spr_tileset_sunnysideworld_16px.png');
        
        this.load.setPath('../assets/sounds');
        
        this.load.setPath('../assets/maps');
        this.load.tilemapTiledJSON('examen_av','examen_av.json');

        this.load.setPath('../assets/fonts/');
        this.load.bitmapFont('UIFont','gameFont.png','gameFont.xml');
        this.load.bitmapFont('dialogFont','ThaleahFat_16.png','ThaleahFat_16.xml');
        
    }

    create()
    { 
        // Variables varias
        this.hasTools = false;
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.map = this.make.tilemap({key: 'examen_av'});
        const tileset = this.map.addTilesetImage('tileset_sunnysideworld_16px', 'tileset_sunnysideworld_16px');

        // Fondo y suelo
        const waterLayer = this.map.createLayer('water', tileset, 0, 0);
        const cliffLayer = this.map.createLayer('cliff', tileset, 0, 0);
        const landLayer = this.map.createLayer('land', tileset, 0, 0);
        const landDetailsLayer = this.map.createLayer('land_details', tileset, 0, 0);        
        this.forestDevastatedLayer =this.map.createLayer('forest_devastated', tileset, 0, 0);

        // Edificios
        this.caveInLayer = this.map.createLayer('cave_in', tileset, 0, 0);
        this.caveOutLayer = this.map.createLayer('cave_out', tileset, 0, 0);
        
        const radevStoneLayer = this.map.createLayer('radevs_stone', tileset, 0, 0);
        const richardsGloryLayer = this.map.createLayer('richards_glory', tileset, 0, 0);
        const orchardLayer = this.map.createLayer('orchad', tileset, 0, 0);
        const farmLayer = this.map.createLayer('farm', tileset, 0, 0);
        const houseLv0Layer = this.map.createLayer('house_lv0', tileset, 0, 0);

        // Coliosnes
        this.collisionsLayer = this.map.createLayer('collisions_state0', tileset, 0, 0);
        if(this.collisionsLayer) {
        this.collisionsLayer.setVisible(false);
        this.collisionsLayer.setCollisionByExclusion([-1]);
    }

        // Límites de la cámara
        this.cameras.main.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);
        this.physics.world.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);
    
        // Zona de la cueva
        const grave = this.map.findObject('objects', obj => obj.name === 'tumba');

        let caveZone

        if(grave){
            caveZone = this.add.zone(grave.x, grave.y, grave.width, grave.height);
            
            this.physics.world.enable(caveZone);
            caveZone.body.setAllowGravity(false);
            caveZone.body.setImmovable(true); 
        } else{
            console.error("No encuentro la tumba");
        }

        // DEBUGG
        this.physics.world.createDebugGraphic();

        // Creo a mi strudent
        this.student = new Student(this, 200, 200);

        // Creo los objetos
        // Grupos
        this.treesGroup = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.treeZonesGroup = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.npcsGroup = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.npcsZonesGroup = this.physics.add.group({
            immovable: true,
            allowGravity: false
        });

        this.buildingsGroup = this.physics.add.group({ immovable: true, allowGravity: false });

        this.gameObjects = this.map.getObjectLayer('objects');
        this.gameObjects.objects.forEach(function(element){
            
            let spriteAux = null;

            switch(element.type){
                case 'tree':
                    const tree = new TreePrefab(
                        this,
                        {
                            posX:element.x,
                            posY:element.y,
                            spriteTag:element.type,
                        }
                    );
                    this.treesGroup.add(tree);
                    this.treeZonesGroup.add(tree.zone);
                    break;
                case 'pozo':
                    spriteAux = this.buildingsGroup.create(element.x, element.y, 'pozo');
                    break;
                case 'orchad':
                    spriteAux = this.buildingsGroup.create(element.x, element.y, 'huerto');
                    break;
                case 'richards_glory':
                    spriteAux = this.buildingsGroup.create(element.x, element.y, 'monumento');
                    break;
                case 'tienda':
                    //spriteAux = this.buildingsGroup.create(element.x, element.y, 'tienda');
                    break;
                case 'farm':
                    spriteAux = this.buildingsGroup.create(element.x, element.y, 'granja');
                    break;
                case'npc':
                    let textDialog = "HOLA!";
                    if(element.properties){
                        const prop = element.properties.find(p => p.name === 'dialog');
                        if(prop){
                            textDialog = prop.value;
                        }
                    }

                    const npcData = {
                        posX: element.x,
                        posY: element.y,
                        id: element.name,    
                        dialogo: textDialog
                    }

                    const npc = new npcPrefab(this, npcData);
                    this.npcsGroup.add(npc);
                    this.npcsZonesGroup.add(npc.zone);
                    break;
                
                default:
                    break;
            }
        }, this);

        // Colisiones
        this.physics.add.collider(this.student, this.collisionsLayer);
        this.physics.add.collider(this.student, this.treesGroup);
        this.physics.add.collider(this.student, this.buildingsGroup);

        // Colision + insteraccion cueva
        if(caveZone){
            this.physics.add.overlap(this.student, caveZone, () => {
                if(Phaser.Input.Keyboard.JustDown(this.keySpace)){
                    console.log("¡Interactuando con la cueva!");
                    if (this.caveOutLayer && this.caveOutLayer.visible) {
                         this.caveOutLayer.setVisible(false);
                         this.hasTools = true;
                    }
                }
            })
        }

        this.physics.add.overlap(this.student, this.treeZonesGroup, (student, zone) => {
            if (zone.parentTree && !zone.parentTree.isChopped && Phaser.Input.Keyboard.JustDown(this.keySpace)) {
    
                // USAMOS LA NUEVA FUNCIÓN
                 student.startCutting(); 
    
                zone.parentTree.cutDown();
            }
        });

        this.events.on(EVENTS.ADD_WOOD, (amount) => {
            this.madera += amount;
            
            console.log("+ " + amount + " de madera.");
        });

        // La cámara sigue al student
        this.cameras.main.startFollow(this.student);
        this.cameras.main.setZoom(4);
    }

    loadAnimations()
    {
        this.anims.create(
        {
            key: 'grow',
            frames:this.anims.generateFrameNumbers('weat', {start:0, end:5}),
            frameRate: 1,
            repeat: 0,
            hideOnComplete:true
        });
        this.anims.create(
        {
            key: 'idleCow',
            frames:this.anims.generateFrameNumbers('cow', {start:0, end:3}),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create(
        {
            key: 'idlePig',
            frames:this.anims.generateFrameNumbers('pig', {start:0, end:3}),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create(
        {
            key: 'idleChicken',
            frames:this.anims.generateFrameNumbers('chicken', {start:0, end:3}),
            frameRate: 10,
            repeat: -1
        });
    }

    update()
    { //Actualiza whatever
        this.student.update();

        this.student.setDepth(this.student.y);
    }
}