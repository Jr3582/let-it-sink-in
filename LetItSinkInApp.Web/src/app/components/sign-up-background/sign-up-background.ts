import { afterNextRender, Component, ElementRef, viewChild } from '@angular/core';
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js';
import * as THREE from 'three';

@Component({
  imports: [],
  selector: 'app-sign-up-background',
  styleUrl: './sign-up-background.css',
  templateUrl: './sign-up-background.html',
})
export class SignUpBackground {
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private frameId = 0;
  private renderer?: THREE.WebGLRenderer;


  constructor() {
    afterNextRender(() => {
      const self = this;
      const canvasHeight = this.canvas().nativeElement.clientHeight;
      const canvasWidth = this.canvas().nativeElement.clientWidth;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(60, canvasWidth / canvasHeight, 0.1, 100);
      camera.position.z = 5;

      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas().nativeElement, alpha: true, antialias: true });

      renderer.setSize(canvasWidth, canvasHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      this.renderer = renderer;
      
      const geometry = new ParametricGeometry(mobius, 30, 4);
      const material = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })
      const strip = new THREE.Mesh(geometry, material);

      strip.scale.set(3, 3, 3);

      scene.add(strip);

      function mobius(u: number, v: number, target: THREE.Vector3) {
        const theta = u * 2 * Math.PI;
        const t = v - 0.5;
        const x = (1 + t * Math.cos(theta/2)) * Math.cos(theta);
        const y = (1 + t * Math.cos(theta/2)) * Math.sin(theta);
        const z = t * Math.sin(theta/2);
        target.set(x, y, z);
      }

      function animate() {
        strip.rotation.x += 0.003;
        strip.rotation.y -= 0.003;

        renderer.render(scene, camera)

        self.frameId = requestAnimationFrame(animate);
      }
      animate();

    })
    

  }
  ngOnDestroy() {
    cancelAnimationFrame(this.frameId);
    this.renderer?.dispose();
  }
}
