import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DoorSceneProps {
  doorOpen: boolean;
}

export function DoorScene({ doorOpen }: DoorSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doorGroupRef = useRef<THREE.Group | null>(null);
  const insideGlowRef = useRef<THREE.PointLight | null>(null);
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const wrap = canvas.parentElement;
    if (!wrap) return;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0xede8e0, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 1.0, 10);

    function resize() {
      const w = wrap!.clientWidth;
      const h = wrap!.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();

    // Lights
    const ambient = new THREE.AmbientLight(0xfff8f0, 2.2);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff0d0, 1.8);
    sunLight.position.set(3, 8, 6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xe8f0ff, 0.6);
    fillLight.position.set(-4, 2, 4);
    scene.add(fillLight);

    const insideGlow = new THREE.PointLight(0xffe8b0, 0, 5);
    insideGlow.position.set(0, 1.2, -0.5);
    scene.add(insideGlow);
    insideGlowRef.current = insideGlow;

    // Materials
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe8e0d4, roughness: 0.95 });
    const wallTrimMat = new THREE.MeshStandardMaterial({ color: 0xd8cfc0, roughness: 0.9 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xc8b89a, roughness: 0.8, metalness: 0.0 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8B5E3C, roughness: 0.6, metalness: 0.05 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xf5f0e8, roughness: 0.85 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc8922a, roughness: 0.2, metalness: 0.85 });
    const brassLockMat = new THREE.MeshStandardMaterial({ color: 0xb8831a, roughness: 0.15, metalness: 0.9 });

    // Floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.2;
    floor.receiveShadow = true;
    scene.add(floor);

    const baseboard = new THREE.Mesh(new THREE.BoxGeometry(14, 0.15, 0.08), wallTrimMat);
    baseboard.position.set(0, -2.13, -0.7);
    scene.add(baseboard);

    // Wall
    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(14, 8, 0.25), wallMat);
    wallBack.position.set(0, 1.8, -1.0);
    wallBack.receiveShadow = true;
    scene.add(wallBack);

    const chairRail = new THREE.Mesh(new THREE.BoxGeometry(14, 0.08, 0.1), wallTrimMat);
    chairRail.position.set(0, -0.5, -0.87);
    scene.add(chairRail);

    const wainscot = new THREE.Mesh(
      new THREE.BoxGeometry(14, 1.7, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xddd6c8, roughness: 0.95 })
    );
    wainscot.position.set(0, -1.35, -0.88);
    scene.add(wainscot);

    const crown = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 0.14), wallTrimMat);
    crown.position.set(0, 3.5, -0.87);
    scene.add(crown);

    // Door frame
    const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.0, 0.2), frameMat);
    fLeft.position.set(-1.42, 0.3, -0.75);
    scene.add(fLeft);

    const fRight = fLeft.clone();
    fRight.position.x = 1.42;
    scene.add(fRight);

    const fTop = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.16, 0.2), frameMat);
    fTop.position.set(0, 2.78, -0.75);
    scene.add(fTop);

    // Door group
    const doorGroup = new THREE.Group();
    doorGroup.position.set(-1.33, 0.28, -0.65);
    doorGroupRef.current = doorGroup;

    const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(2.64, 4.98, 0.09), woodMat);
    doorSlab.position.set(1.32, 0, 0);
    doorSlab.castShadow = true;
    doorGroup.add(doorSlab);

    // Door panels
    const panelMat2 = new THREE.MeshStandardMaterial({ color: 0x7a5030, roughness: 0.65 });
    const panelPositions = [1.1, -0.8, -2.2];
    const panelHeights = [1.4, 1.4, 0.8];
    
    panelPositions.forEach((py, i) => {
      const pw = 2.1, ph = panelHeights[i];
      const panel = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.03), panelMat2);
      panel.position.set(1.32, py, 0.045);
      doorGroup.add(panel);

      const bevelMat = new THREE.MeshStandardMaterial({ color: 0x9a6d48, roughness: 0.5 });
      const bH = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.06, 0.04, 0.02), bevelMat);
      bH.position.set(1.32, py + ph / 2, 0.055);
      doorGroup.add(bH);

      const bH2 = bH.clone();
      bH2.position.y = py - ph / 2;
      doorGroup.add(bH2);

      const bV = new THREE.Mesh(new THREE.BoxGeometry(0.04, ph + 0.04, 0.02), bevelMat);
      bV.position.set(1.32 - pw / 2, py, 0.055);
      doorGroup.add(bV);

      const bV2 = bV.clone();
      bV2.position.x = 1.32 + pw / 2;
      doorGroup.add(bV2);
    });

    // Door handle
    const hPlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.05), brassMat);
    hPlate.position.set(2.45, -0.15, 0.08);
    doorGroup.add(hPlate);

    const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 10), brassMat);
    hBar.rotation.z = Math.PI / 2;
    hBar.position.set(2.6, -0.22, 0.07);
    doorGroup.add(hBar);

    // Lock
    const lockCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.09, 20), brassLockMat);
    lockCyl.rotation.x = Math.PI / 2;
    lockCyl.position.set(2.45, 0.18, 0.09);
    doorGroup.add(lockCyl);

    const keySlot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0x1a0f00, roughness: 1 })
    );
    keySlot.rotation.x = Math.PI / 2;
    keySlot.position.set(2.45, 0.18, 0.09);
    doorGroup.add(keySlot);

    // Hinges
    const hingeMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, roughness: 0.3, metalness: 0.8 });
    [0.8, -0.5, -1.7].forEach((hy) => {
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.06), hingeMat);
      hinge.position.set(0.04, hy, 0.0);
      doorGroup.add(hinge);
    });

    scene.add(doorGroup);

    // Inside wall
    const insideWall = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 8),
      new THREE.MeshStandardMaterial({ color: 0xf0ebe0, roughness: 1, side: THREE.FrontSide })
    );
    insideWall.position.set(0, 1.8, -1.1);
    insideWall.rotation.y = Math.PI;
    scene.add(insideWall);

    // Animation
    const timer = new THREE.Timer();
    const OPEN_ANGLE = -Math.PI * 0.73;

    function animate() {
      requestAnimationFrame(animate);
      const t = timer.getElapsed();

      // Smooth door swing
      currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * 0.055;
      if (doorGroupRef.current) {
        doorGroupRef.current.rotation.y = currentAngleRef.current;
      }

      // Gentle camera drift
      camera.position.y = 1.0 + Math.sin(t * 0.25) * 0.03;

      renderer.render(scene, camera);
    }
    animate();

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const OPEN_ANGLE = -Math.PI * 0.73;
    targetAngleRef.current = doorOpen ? OPEN_ANGLE : 0;
    if (insideGlowRef.current) {
      insideGlowRef.current.intensity = doorOpen ? 1.8 : 0;
    }
  }, [doorOpen]);

  return (
    <div className="relative w-full h-full bg-[#ede8e0] overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent to-transparent opacity-40" 
           style={{ background: 'radial-gradient(circle at 20% 80%, rgba(139,94,60,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.3) 0%, transparent 40%)' }} 
      />
    </div>
  );
}