export class Coins extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y){
        super(scene, x, y, 'coins');

        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        this.setCollideWorldBounds(true);

        this.setScale(0.07);
        
    }
    collect(player, coins){
      this.destroy(); // Remove the coin
    // Add score, sound, etc.    
    }
    coinCleanup(){
        if (this.x<-100){
        this.destroy();
        }
    }
}

    
    
