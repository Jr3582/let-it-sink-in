import { afterNextRender, Component, ElementRef, viewChild, } from '@angular/core';
import * as THREE from 'three';

@Component({
  imports: [],
  selector: 'app-cta-background',
  styleUrl: './cta-background.css',
  templateUrl: './cta-background.html',
})
export class CtaBackground {
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private onResize?: () => void;
  private frameId = 0;
  constructor() {
    afterNextRender(() => {
      const el = this.canvas().nativeElement;
      const ringSettings = [
        { radius: 1.9, tiltX: 1.2, tiltY: 0.6, speed: 0.008, color: 0x38bdf8 },
        { radius: 2.2, tiltX: 1.4, tiltY: 1.14, speed: -0.006, color: 0xf87171 },
        { radius: 2.6, tiltX: 1.2, tiltY: -1.2, speed: 0.003, color: 0x34d399 }
      ]
      const spinArray: { group: THREE.Group; speed: number}[] = [];

      const scene = new THREE.Scene();
      this.scene = scene;
      const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 100);
      camera.position.z = 5;
      const renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
      this.renderer = renderer;
      renderer.setSize(el.clientWidth, el.clientHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // RESIZE
      this.onResize = () => {
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateWorldMatrix(true, true);
        renderer.setSize(el.clientWidth, el.clientHeight, false);

      }

      const geometry = new THREE.IcosahedronGeometry(1.1, 1);
      const material = new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.50 });
      const sun = new THREE.Mesh(geometry, material);

      for(const setting of ringSettings ) {
        const ringGeometry = new THREE.TorusGeometry(setting.radius, 0.012, 8, 160);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: setting.color, transparent: true, opacity: 0.25 });
        const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);

        const moonGeometry = new THREE.SphereGeometry(0.09, 16, 16);
        const moonMaterial = new THREE.MeshBasicMaterial({ color: setting.color })
        const moonMesh = new THREE.Mesh(moonGeometry, moonMaterial);

        moonMesh.position.x = setting.radius;

        const tiltGroup = new THREE.Group();
        tiltGroup.add(ringMesh);
        tiltGroup.rotation.x = setting.tiltX;
        tiltGroup.rotation.y = setting.tiltY;

        const spinGroup = new THREE.Group();
        spinArray.push({group: spinGroup, speed: setting.speed});
        spinGroup.add(moonMesh);
        tiltGroup.add(spinGroup);

        scene.add(tiltGroup);
      }

      scene.add(sun);

      const self = this;
      function animate() {
        sun.rotation.y += 0.003;
        sun.rotation.x += 0.003;
        for(const spin of spinArray) {
          spin.group.rotation.z += spin.speed;
        }
        renderer.render(scene, camera);
        self.frameId = requestAnimationFrame(animate);
      }
      animate();
    })
  }
  ngOnDestroy() {
    cancelAnimationFrame(this.frameId);
    this.scene?.traverse(obj => {
      if(obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    })

    if(this.onResize){
      window.removeEventListener('resize', this.onResize);
    }
    this.renderer?.dispose();
  }
}

