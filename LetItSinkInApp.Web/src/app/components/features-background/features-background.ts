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
  private frameId = 0;
  private renderer?: THREE.WebGLRenderer;
  protected widthSeg = 60;
  protected heightSeg = 60

  constructor() {
    afterNextRender(() => {
      const canvas = this.bg().nativeElement;
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
      camera.position.z = 10;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const geometry = new THREE.PlaneGeometry(30, 30, this.widthSeg, this.heightSeg);
      const material = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })
      const mesh= new THREE.Mesh(geometry, material);

      scene.add(mesh)

      renderer.render(scene, camera);

      const clock = new THREE.Clock();

      const pos = geometry.attributes['position'];
      const original = pos.array.slice();

      const self = this;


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
