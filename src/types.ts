/**
 * 游戏实体接口定义
 */
export interface GameObject {
  id: string;
  position: Vector3;
  rotation: Vector3;
  scale: Vector3;
  velocity: Vector3;
  health: number;
  maxHealth: number;
  isActive: boolean;
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Player extends GameObject {
  name: string;
  score: number;
  combo: number;
  isGrounded: boolean;
  canAttack: boolean;
  attackCooldown: number;
}

export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  currentTime: number;
  deltaTime: number;
  frameCount: number;
}

export type Team = 'red' | 'blue';

export interface MechConfig {
  team: Team;
  speed: number;
  jumpForce: number;
  attackDamage: number;
  attackRange: number;
}
