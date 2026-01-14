import { STUDENT } from "../core/constants.js";

export class Student extends Phaser.Physics.Arcade.Sprite 
{
    constructor(_scene,_posX,_posY,_spriteTag='student')
    { 
        //instanciar el objeto
        super(_scene, _posX, _posY, 'student');

        this.scene = _scene;
        this.scene.add.existing(this);
        this.scene.physics.world.enable(this);

        this.body.setSize(11, 5);
        this.body.setOffset(43, 34);
        this.body.setCollideWorldBounds(true);

        this.state = 'walk'; 
        this.lastDirection = 'down';

        this.cursors = this.scene.input.keyboard.createCursorKeys();

        this.loadAnimations();

        this.anims.play('idle', true);

        this.isCutting = false;
        this.on('animationcomplete', () => {
            if(this.anims.currentAnim.key === 'axe') {
            this.isCutting = false;
        }
    });

    }

   loadAnimations()
   {
        this.anims.create(
        {
            key: 'idle',
            frames:this.anims.generateFrameNumbers('student', {start:0, end:8}),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create(
        {
            key: 'walking',
            frames:this.anims.generateFrameNumbers('student', {start:23, end:30}),
            frameRate: 10,
            repeat: -1
        });
    
        this.anims.create(
        {
            key: 'run',
            frames:this.anims.generateFrameNumbers('student', {start:46, end:53}),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create(
        {
            key: 'dig',
            frames:this.anims.generateFrameNumbers('student', {start:69, end:81}),
            frameRate: 10,
            repeat: 2
        });

        this.anims.create(
        {
            key: 'axe',
            frames:this.anims.generateFrameNumbers('student', {start:92, end:101}),
            frameRate: 10,
            repeat: 0
        });

        this.anims.create(
        {
            key: 'mining',
            frames:this.anims.generateFrameNumbers('student', {start:115, end:124}),
            frameRate: 10,
            repeat: 0
        });

        this.anims.create(
        {
            key: 'watering',
            frames:this.anims.generateFrameNumbers('student', {start:138, end:142}),
            frameRate: 10,
            repeat: 2
        });

        this.anims.create(
        {
            key: 'hammering',
            frames:this.anims.generateFrameNumbers('student', {start:161, end: 183}),
            frameRate: 10,
            repeat: 0
        });
    }

    preUpdate(time,delta)
    {
        this.handleMovement()   
        super.preUpdate(time, delta);
    }

    startCutting(){
        if (this.isCutting) return;

        this.isCutting = true;
        this.play('axe', true);
    }

     handleMovement() {
        if(this.isCutting) {
            this.body.setVelocity(0, 0); // Frenar en seco
            return;
        }
        
        if (this.state !== 'walk') return;

        if (!this.lastDirection) this.lastDirection = 'left';

        if (this.cursors.left.isDown) {
            this.body.setVelocityX(-STUDENT.SPEED);
            this.body.setVelocityY(0);
            this.setFlipX(true);
            this.anims.play('walking', true);
            this.lastDirection = 'left';
        } else if (this.cursors.right.isDown) {
            this.body.setVelocityX(STUDENT.SPEED);
            this.body.setVelocityY(0);
            this.setFlipX(false);
            this.anims.play('walking', true);
            this.lastDirection = 'right';
        } else if (this.cursors.up.isDown) {
            this.body.setVelocityY(-STUDENT.SPEED);
            this.body.setVelocityX(0);
            this.setFlipX(false);
            this.anims.play('walking', true);
            this.lastDirection = 'up';
        } else if (this.cursors.down.isDown) {
            this.body.setVelocityY(STUDENT.SPEED);
            this.body.setVelocityX(0);
            this.setFlipX(false);
            this.anims.play('walking', true);
            this.lastDirection = 'down';
        } else {
            this.body.setVelocity(0, 0);
            switch (this.lastDirection) {
                case 'left':
                    this.setFlipX(true);
                    this.anims.play('idle', true);
                    break;
                case 'right':
                    this.setFlipX(false);
                    this.anims.play('idle', true);
                    break;
                case 'up':
                    this.anims.play('idle', true);
                    break;
                case 'down':
                    this.anims.play('idle', true);
                    break;
            }
        }
    }

}