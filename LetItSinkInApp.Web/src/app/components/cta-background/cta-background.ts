import { afterNextRender, Component, viewChild, ElementRef } from '@angular/core';
import * as THREE from 'three';


@Component({
  imports: [],
  selector: 'app-cta-background',
  styleUrl: './cta-background.css',
  templateUrl: './cta-background.html',
})
export class CtaBackground {
  bg = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private frameId = 0;
  private renderer?: THREE.WebGLRenderer;
  constructor() {
    afterNextRender(() => {
      const canvas = this.bg().nativeElement;

      const client_width = canvas.clientWidth;
      const client_height = canvas.clientHeight;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(60, client_width / client_height, 0.1, 100);
      camera.position.z = 10;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true});
      this.renderer = renderer;

      renderer.setSize(client_width, client_height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      
      const geometry = new THREE.RingGeometry(1, 1.025, 64);

      const duration = 12;
      const rings: THREE.Mesh[] = [];
      const materials: THREE.MeshBasicMaterial[] = [];

      let prevAges = [0, 0, 0, 0];

      for(let i = 0; i < 4; i++) {
        const material = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, })
        const ring = new THREE.Mesh(geometry, material);
        scene.add(ring);
        rings.push(ring);
        materials.push(material);
      }

      const clock = new THREE.Clock();

      const self = this;

      function animate() {
        const time = clock.getElapsedTime();
        for(let i = 0; i < 4; i++) {
          const age = (time - (i * duration / 4) + duration) % duration;
          if(age < prevAges[i]) {
            const dropX = Math.random() * 10 - 5;
            const dropY = Math.random() * 10 - 5;
            rings[i].position.set(dropX, dropY, 0);
          }
          rings[i].scale.set(age, age, age)
          materials[i].opacity = 0.75 - (age / duration);

          prevAges[i] = age;
        }

        renderer.render(scene, camera);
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
