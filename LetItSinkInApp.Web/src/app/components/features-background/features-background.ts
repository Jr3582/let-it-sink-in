import { afterNextRender, Component, viewChild, ElementRef } from '@angular/core';
import * as THREE from 'three';

@Component({
  imports: [],
  selector: 'app-features-background',
  styleUrl: './features-background.css',
  templateUrl: './features-background.html',
})
export class FeaturesBackground {

  bg = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    afterNextRender(() => {
      const canvas = this.bg().nativeElement;
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
      camera.position.z = 5;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const geometry = new THREE.PlaneGeometry(30, 30, 240, 240);
      const material = new THREE.PointsMaterial({ color: 808080, size: 0.025});
      const plane = new THREE.Points(geometry, material);

      scene.add(plane)

      renderer.render(scene, camera);

      const clock = new THREE.Clock();

      const pos = geometry.attributes['position'];
      const original = pos.array.slice();

      function animate() {
        const time = clock.getElapsedTime();
        for(let i = 0; i < pos.count; i++) {
          const original_x = original[i * 3];
          const original_y = original[i * 3 + 1];
          const new_y = original_y + Math.sin(time + original_x + original_y) * 0.4;
          pos.setY(i, new_y);
        }
        pos.needsUpdate = true;
        renderer.render(scene, camera);

        requestAnimationFrame(animate);
      }
      animate();
    })
  }
}
