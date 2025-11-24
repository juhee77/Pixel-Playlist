import Phaser from 'phaser';

import roomBg from '../../assets/room_bg.png';
import furniture from '../../assets/furniture.png';
import bed from '../../assets/bed.png';
import desk from '../../assets/desk.png';
import plant from '../../assets/plant.png';

export default class MainScene extends Phaser.Scene {
    constructor() {
        super('MainScene');
    }

    preload() {
        this.load.image('room_bg', roomBg);
        this.load.image('furniture', furniture);
        this.load.image('bed', bed);
        this.load.image('desk', desk);
        this.load.image('plant', plant);
    }

    create() {
        // Add Room Background
        const bg = this.add.image(400, 300, 'room_bg');
        bg.setDisplaySize(800, 600);

        // Add a player placeholder (Red square)
        this.player = this.add.rectangle(400, 400, 32, 64, 0xff0000);
        this.physics.add.existing(this.player);
        this.player.body.setCollideWorldBounds(true);

        this.cursors = this.input.keyboard.createCursorKeys();

        // Enable input for dragging
        this.input.on('drag', function (pointer, gameObject, dragX, dragY) {
            gameObject.x = dragX;
            gameObject.y = dragY;
        });
    }

    addFurniture(type) {
        // Add furniture to the center of the screen
        const item = this.add.image(400, 300, type);
        item.setInteractive();
        this.input.setDraggable(item);

        // Scale down if too big (assuming generated images might be large)
        if (item.width > 200) {
            item.setDisplaySize(100, 100 * (item.height / item.width));
        }
    }

    addPixelArt(imageUrl) {
        // Load the new image dynamically
        this.load.image('pixelArt-' + Date.now(), imageUrl);
        this.load.once('complete', () => {
            const key = 'pixelArt-' + Date.now();
            // Add to the center of the wall
            const art = this.add.image(400, 200, key);
            art.setDisplaySize(100, 100); // Scale it down
            art.setInteractive();
            this.input.setDraggable(art);
        });
        this.load.start();
    }

    update() {
        if (this.cursors.left.isDown) {
            this.player.body.setVelocityX(-160);
        } else if (this.cursors.right.isDown) {
            this.player.body.setVelocityX(160);
        } else {
            this.player.body.setVelocityX(0);
        }

        if (this.cursors.up.isDown) {
            this.player.body.setVelocityY(-160);
        } else if (this.cursors.down.isDown) {
            this.player.body.setVelocityY(160);
        } else {
            this.player.body.setVelocityY(0);
        }
    }
}
