import * as THREE from 'three';
import { GameScene } from './game/Scene.js';
import { Mech } from './game/Mech.js';

/**
 * 主游戏类
 * 整合场景、机甲和游戏循环
 */
class Game {
  private scene: GameScene;
  private player: Mech;
  private enemy: Mech;
  private isRunning: boolean = true;
  private lastTime: number = 0;

  constructor() {
    // 初始化场景
    this.scene = new GameScene();
    this.scene.setupLights();
    this.scene.createArena();

    // 创建玩家和敌人
    this.player = new Mech('red', new THREE.Vector3(-3, 0, 0));
    this.enemy = new Mech('blue', new THREE.Vector3(3, 0, 0));

    this.scene.scene.add(this.player.mesh);
    this.scene.scene.add(this.enemy.mesh);

    // 启动游戏循环
    this.lastTime = performance.now();
    this.gameLoop(this.lastTime);

    console.log('🎮 Pixel Mecha Arena initialized');
    console.log(`📦 Three.js r${THREE.REVISION}`);
    console.log(`⚡ Vite 8 + TypeScript 7 (strict)`);
  }

  private gameLoop(currentTime: number): void {
    if (!this.isRunning) return;

    requestAnimationFrame(this.gameLoop.bind(this));

    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    this.update(deltaTime);
    this.render();
  }

  private update(deltaTime: number): void {
    // 更新机甲状态
    this.player.update(deltaTime);
    this.enemy.update(deltaTime);

    // 简单的旋转动画展示
    this.player.mesh.rotation.y += deltaTime * 0.5;
    this.enemy.mesh.rotation.y -= deltaTime * 0.5;

    // 相机轻微移动增加动态感
    const time = performance.now() * 0.001;
    this.scene.camera.position.x = Math.sin(time * 0.3) * 2;
    this.scene.camera.lookAt(0, 0, 0);
  }

  private render(): void {
    this.scene.renderer.render(this.scene.scene, this.scene.camera);
  }

  public dispose(): void {
    this.isRunning = false;
    this.player.dispose();
    this.enemy.dispose();
    this.scene.dispose();
  }
}

// 启动游戏
new Game();
