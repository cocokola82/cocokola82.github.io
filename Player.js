export class Player extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y){
        super(scene, x, y, 'run 1');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setSize(50, 100);
        this.body.setOffset(40, 5);

        this.setBounce(0.1);
        this.setCollideWorldBounds(true);
        this.RunAnim();
        
    }
    RunAnim(){
        this.anims.create({
        key: 'run',
        frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1  // -1 means loop forever
    });
    this.play('run');
    }

    jumpAnim(speed){
        //chechks if it is colliding with the floor before initating
        if(this.body.blocked.down){
            this.setVelocityY(-330 - (speed - 250) * 0.3);            
        }
    }

    deadAnim(){
        this.anims.create({
        key: 'dead',
        frames: this.anims.generateFrameNumbers('player', { start: 4, end: 7 }),
        frameRate: 10,
        repeat: -1  // -1 means loop forever
    });
    this.play('dead');
    }
}