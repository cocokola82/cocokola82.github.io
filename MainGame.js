// "Every great game begins with a single scene. Let's make this one unforgettable!"
import { Player } from './gameObjects/Player.js';
import { Coins } from './gameObjects/Coins.js';
import { Rock } from './gameObjects/Rock.js';
import { Fire } from './gameObjects/Fire.js';
export class MainGame extends Phaser.Scene {
    constructor() {
        super('MainGame');
        this.livesLost = 0;       
        this.gameOver = false;
        this.coinScore = 0;
        this.score = 0;
        this.newScore = 0;
        this.speed = 250;
    }

    init() {
        // Initialize scene
    }

    preload() {
        // Load assets
        this.load.image('startText', 'assets/pressSpace.png');
        this.load.image('bg1', 'assets/bg1.png');
        this.load.image('floor', 'assets/floor.png');
        this.load.spritesheet('player', 'assets/FP.png', { 
        frameWidth: 110, // Replace with your frame width
        frameHeight: 105 // Replace with your frame height
    });
        this.load.image('jump', 'assets/Jump .png');
        this.load.image('lives', 'assets/lives.png');
        this.load.image('coins', 'assets/coins.png');
        this.load.image('rocks', 'assets/Rocky.png');
        this.load.image('fires', 'assets/firey.png');
        this.load.image('stats', 'assets/Game Over.png');
        this.load.image('warning', 'assets/warning.png');
        this.load.image('MMU', 'assets/MM unhovered.png');
        this.load.image('MM', 'assets/MM hovered.png');
        this.load.image('coinStat', 'assets/Coins Text.png');
        this.load.image('scoreStat', 'assets/Score Text.png');
        this.load.audio('MG', 'assets/MG.mp3');
        this.load.audio('collect', 'assets/coinCollect.mp3');
        this.load.audio('hit', 'assets/rockHit.mp3');
        this.load.audio('punch', 'assets/punch.mp3');
    }

    create() {
        // Create game objects
        this.background = this.add.tileSprite(460, 270, 1280, 540, 'bg1');
        this.floor = this.physics.add.staticImage(460, 260, 'floor').setScale(1.5);
        this.stats = this.add.image(460, -300, 'stats');

        //this is a invivsble box collider for the game over box, so it doesnt fall through the screem
        this.collide = this.add.rectangle(460, 470, 200, 20, 0xff0000).setVisible(false);
        this.physics.add.existing(this.collide, true);

        //sets the size of the hitbox cause the hitbox is too big for some reason
        this.floor.body.setSize(930, 540);

        //sets the positon of the hitbox
        this.floor.body.setOffset(-140, 339);
        
        this.MMenu = this.add.sprite(460, 400, 'MMU').setInteractive();
        this.MMenu.setVisible(false);
        this.MMenu.setScale(0.4);

        //sets ground tranparency to 0
        //basically i made a fake floor so the scrolling background will work alongside the ground
        this.floor.alpha = (0);

        this.player = new Player(this,150,260);
        this.text = this.add.image(460, 270, 'startText').setScale(0.5);
        this.time.delayedCall(700, () => {
        this.text.destroy();
        });
        this.lives1 = this.add.image(130, 35, 'lives').setScale(0.03);
        this.lives2 = this.add.image(90, 35, 'lives').setScale(0.03);
        this.lives3 = this.add.image(50, 35, 'lives').setScale(0.03);
        this.lives = [this.lives1,this.lives2,this.lives3];
        this.coinIMG = this.add.image(880, 30, 'coins').setScale(0.07);
        this.coins = this.physics.add.group();
        this.rocks = this.physics.add.group();
        this.fires = this.physics.add.group();

        //add collisons with the objects and ground
        this.physics.add.collider(this.player,this.floor);
        this.physics.add.collider(this.coins,this.floor);
        this.physics.add.collider(this.rocks,this.floor);
        this.physics.add.collider(this.fires,this.floor);
        this.physics.add.collider(this.stats,this.collide);
        this.cursors = this.input.keyboard.createCursorKeys();

        //audio
        this.collect = this.sound.add('collect', {
            volume: 0.1,
        });
        this.hit = this.sound.add('hit');
        this.punch = this.sound.add('punch', {
            volume: 0.1,
        });
        this.MG = this.sound.add('MG', {
            loop: true,
            volume: 0.5,
        });
        this.MG.play();

        this.coinStat = this.add.image(370, 300, 'coinStat').setScale(0.45);
        this.coinStat.setVisible(false);
        this.coinText = this.add.text(820, 15, '0', {
        fontSize: '32px',
        fill: '#000000'
        });

        this.scoreStat = this.add.image(370, 220, 'scoreStat').setScale(0.45);
        this.scoreStat.setVisible(false);
        this.scoreText = this.add.text(380, 15, 'Score: 0', {
        fontSize: '32px',
        fill: '#000000'
        });

        if (!this.gameOver){
        this.spawnNext();
        }
    }

//chooses which object to spawn
spawnNext() {
    //pick randomly each spawn
    const type = Phaser.Math.Between(1,3);
    console.log(type);
    if (type == 1) {
        this.coinSpawn();
    } 
    if (type == 2) {
        this.rockSpawn();
    }
    else if (type == 3 && this.speed >= 400) {
        this.fireSpawn();
    }


    this.min = Math.max(500, 1500 - Math.floor(this.speed - 250) * 4);
    this.max = Math.max(1000, 3500 - Math.floor(this.speed - 250) * 4);

    this.nextSpawn = Phaser.Math.Between(this.min, this.max); 
     this.time.delayedCall(this.nextSpawn, () => {
        if (!this.gameOver) this.spawnNext();
    });
}

    rockSpawn(){
    //spawns off screen
    const x = this.scale.width + 50; 
    const y = 360;
    
    this.rock = new Rock(this,x,y);
    this.rocks.add(this.rock);
    }

    fireSpawn(){
    //spawns off screen
    const x = this.scale.width + 50; 
    const y = 360;
    
    this.fire = new Fire(this,x,y);
    this.fires.add(this.fire);
    }
    
    coinSpawn(){
    const x = this.scale.width + 50;
    const y = 386;
    
    this.coin = new Coins(this,x,y);
    this.coins.add(this.coin);
    }

triggerGameOver() {
   this.gameOver = true;
    //stop rocks
    this.rocks.setVelocityX(0);

    //stop spawner
    this.time.removeAllEvents();

    //stop coins
    this.coins.setVelocityX(0); 

    //stop
    this.fires.setVelocityX(0);

    this.rocks.setVisible(false);
    this.coins.setVisible(false);
    this.fires.setVisible(false);
    this.scoreText.setVisible(false);
    this.coinIMG.setVisible(false);
    this.coinText.setVisible(false);

    //dead animation
    this.player.deadAnim();

    //game over box
    this.time.delayedCall(2000, () => {
       this.physics.add.existing(this.stats);
       this.stats.body.setBounce(0.2);
       this.time.delayedCall(3850, () => {
        this.punch.play();
       });
       this.time.delayedCall(4000, () => {
        this.MMenu.setVisible(true);
        this.coinStat.setVisible(true);
        this.scoreStat.setVisible(true);
        this.coinText.setVisible(true);
        this.coinText.x = 450;
        this.coinText.y = 280;
        this.coinText.setScale(1.5);

        this.scoreText.setVisible(true);
        this.scoreText.setText(Math.floor(this.score / 30));
        this.scoreText.x = 450;
        this.scoreText.y = 200;
        this.scoreText.setScale(1.5);
        /**
         * will do something with this later
         */
        this.score = Math.floor(this.score / 30);
        this.newScore = this.score

        const prevBest = parseInt(localStorage.getItem('highScore') || '0');

        //checks if player reached new high score
        if (this.newScore > prevBest) {
        localStorage.setItem('highScore', this.newScore);
        this.isNewHighScore = true;
        } else {
        this.isNewHighScore = false;

        this.scoreText.setText(this.newScore);
}

        console.log(this.newScore);
    });
    });

    //play again
    let Hover = false;
        this.MMenu.on('pointerover', () =>{
            if (!Hover){
                this.MMenu.setTexture('MM');
                Hover = true;
            }
        })

        this.MMenu.on('pointerout', () =>{
            if (Hover){
                this.MMenu.setTexture('MMU');
                Hover = false;
            }
        })

    //send back to main menu/reset
     this.MMenu.on('pointerdown', () =>{
        this.scene.start('MainMenu');
        this.livesLost = 0;       
        this.gameOver = false;
        this.coinScore = 0;
        this.score = 0;
        this.speed = 250;
        this.MG.stop();
    }) 
}

    update(){
        //stops everything in update if its true
        if(this.gameOver) return;
        this.player.update();
        //makes player jump if space key is pressed
        if(Phaser.Input.Keyboard.JustDown(this.cursors.space)){
            this.player.jumpAnim(this.speed);
        }

        //increase the score by 1 every 30 frames
        if (!this.gameOver) {
        this.score++;
        this.speed += 0.2;
        this.scoreText.setText('Score: ' + Math.floor(this.score / 30));
        }
        
        //if the player touches the coin, it dissapears
        this.physics.add.overlap(this.player, this.coins, (player, coin) => {
            coin.collect(player, coin);  
            this.collect.play();
            this.coinScore++;
            this.coinText.setText(this.coinScore);
        });

        //if the player tocuhes a rock, then they loose a life
            this.physics.add.overlap(this.player, this.rocks, (player, rock) => {
            rock.hitPlayer(player, rock);  
            this.hit.play();
            if (this.livesLost < this.lives.length){
            this.lives[this.livesLost].setVisible(false);
            }
            this.livesLost++; 

        //if they lost all three lives, then it is game over
            if(this.livesLost >= 3){
             this.triggerGameOver();   
            }
    });  

             //if the player tocuhes a fire, they take double damage
            this.physics.add.overlap(this.player, this.fires, (player, fire) => {
            fire.fireHit(player, fire);  
            this.hit.play();
            for (let i = 0; i < 2; i++) {
        if (this.livesLost + i < this.lives.length) {
            this.lives[this.livesLost + i].setVisible(false);
            }
        }
            //double damage
            this.livesLost+=2;

        //if they lost all three lives, then it is game over
            if(this.livesLost >= 3){
             this.triggerGameOver();   
            }
    });

        //uhh scrolling stuff idk
        this.rocks.setVelocityX(-this.speed);
        this.coins.setVelocityX(-this.speed);
        this.fires.setVelocityX(-this.speed);
        this.background.tilePositionX += this.speed * 0.06;
    }
}
