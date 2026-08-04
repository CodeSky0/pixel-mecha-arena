import * as THREE from 'three';
import type { Team } from '../types.js';

/**
 * 机甲类
 * 表示玩家或敌人的机甲实体
 */
export class Mech {
  public mesh: THREE.Group;
  public team: Team;
  public health: number;
  public maxHealth: number;
  private isAttacking: boolean = false;
  private attackTimer: number = 0;

  constructor(team: Team, position: THREE.Vector3) {
    this.team = team;
    this.maxHealth = 100;
    this.health = this.maxHealth;

    this.mesh = new THREE.Group();
    this.mesh.position.copy(position);
    
    this.createMechModel();
  }

  private createMechModel(): void {
    const color = this.team === 'red' ? 0xff7a52 : 0x56c8ff;
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.3,
      metalness: 0.8,
    });

    // 身体
    const bodyGeometry = new THREE.BoxGeometry(1, 1.2, 0.8);
    const body = new THREE.Mesh(bodyGeometry, material);
    body.castShadow = true;
    this.mesh.add(body);

    // 头部
    const headGeometry = new THREE.BoxGeometry(0.6, 0.5, 0.5);
    const head = new THREE.Mesh(headGeometry, material);
    head.position.y = 0.85;
    head.castShadow = true;
    this.mesh.add(head);

    // 眼睛（发光效果）
    const eyeColor = this.team === 'red' ? 0xff0000 : 0x0088ff;
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: eyeColor });
    const eyeGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.1);
    const eyes = new THREE.Mesh(eyeGeometry, eyeMaterial);
    eyes.position.set(0, 0.9, 0.26);
    this.mesh.add(eyes);

    // 左臂
    const armGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.3);
    const leftArm = new THREE.Mesh(armGeometry, material);
    leftArm.position.set(-0.7, 0.2, 0);
    leftArm.castShadow = true;
    this.mesh.add(leftArm);

    // 右臂
    const rightArm = new THREE.Mesh(armGeometry, material);
    rightArm.position.set(0.7, 0.2, 0);
    rightArm.castShadow = true;
    this.mesh.add(rightArm);

    // 腿部
    const legGeometry = new THREE.BoxGeometry(0.35, 0.7, 0.4);
    const leftLeg = new THREE.Mesh(legGeometry, material);
    leftLeg.position.set(-0.25, -0.95, 0);
    leftLeg.castShadow = true;
    this.mesh.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeometry, material);
    rightLeg.position.set(0.25, -0.95, 0);
    rightLeg.castShadow = true;
    this.mesh.add(rightLeg);
  }

  public update(deltaTime: number): void {
    if (this.isAttacking) {
      this.attackTimer -= deltaTime;
      if (this.attackTimer <= 0) {
        this.isAttacking = false;
      }
    }
  }

  public attack(): void {
    if (!this.isAttacking) {
      this.isAttacking = true;
      this.attackTimer = 0.3;
      
      // 简单的攻击动画
      const arm = this.mesh.children[3];
      if (arm) {
        arm.rotation.x = Math.PI / 3;
      }
    }
  }

  public takeDamage(amount: number): void {
    this.health = Math.max(0, this.health - amount);
  }

  public isDead(): boolean {
    return this.health <= 0;
  }

  public dispose(): void {
    this.mesh.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    });
  }
}
