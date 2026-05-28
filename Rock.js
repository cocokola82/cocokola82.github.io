export class Rock extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y){
        super(scene, x, y, 'rocks');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        
        this.rockSize = 0.15 + Math.random() * 0.04;
        this.setScale(this.rockSize);

    }

    hitPlayer(player,rock){
        this.destroy(); // Remove the rock

    }

    rockCleanup(){
        if (this.x<-100){
        this.destroy();
        }
    }
}