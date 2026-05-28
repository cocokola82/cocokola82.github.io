export class Fire extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y){
        super(scene, x, y, 'fires');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setScale(0.05);

    }

    fireHit(player,fire){
        this.destroy(); // Remove the rock

    }

    fireCleanup(){
        if (this.x<-100){
        this.destroy();
        }
    }
}