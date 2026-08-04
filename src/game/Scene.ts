import * as THREE from 'three';

/**
 * 游戏场景管理器
 * 负责 Three.js 场景、相机和渲染器的初始化与管理
 */
export class GameScene {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  
  private width: number;
  private height: number;

  constructor() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // 创建场景
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x161022);
    this.scene.fog = new THREE.Fog(0x161022, 10, 50);

    // 创建相机
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.width / this.height,
      0.1,
      1000
    );
    this.camera.position.set(0, 3, 8);
    this.camera.lookAt(0, 0, 0);

    // 创建渲染器
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    document.body.appendChild(this.renderer.domElement);

    // 绑定窗口调整事件
    window.addEventListener('resize', this.onResize.bind(this));
  }

  private onResize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  public setupLights(): void {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);

    // 主方向光
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(10, 15, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -15;
    directionalLight.shadow.camera.right = 15;
    directionalLight.shadow.camera.top = 15;
    directionalLight.shadow.camera.bottom = -15;
    this.scene.add(directionalLight);

    // 装饰性点光源
    const pointLight1 = new THREE.PointLight(0xff6b4a, 0.8, 15);
    pointLight1.position.set(-5, 4, 3);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x56c8ff, 0.8, 15);
    pointLight2.position.set(5, 4, 3);
    this.scene.add(pointLight2);
  }

  public createArena(): THREE.Mesh {
    // 竞技场地面
    const geometry = new THREE.PlaneGeometry(30, 20);
    const material = new THREE.MeshStandardMaterial({
      color: 0x1a1428,
      roughness: 0.8,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(geometry, material);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // 网格辅助线
    const gridHelper = new THREE.GridHelper(30, 30, 0xff6b4a, 0x3a2f55);
    gridHelper.position.y = 0.01;
    this.scene.add(gridHelper);

    return floor;
  }

  public dispose(): void {
    window.removeEventListener('resize', this.onResize.bind(this));
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
