"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import type { Task } from '@/types';

interface BlockTowerProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
}

export function BlockTower({ tasks, toggleTask }: BlockTowerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const raycasterRef = useRef<THREE.Raycaster | null>(null);
  const mouseRef = useRef<THREE.Vector2 | null>(null);
  
  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.Fog(0x1A237A, 10, 30);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Raycaster
    raycasterRef.current = new THREE.Raycaster();
    mouseRef.current = new THREE.Vector2();

    const handleResize = () => {
      if (!renderer || !camera || !mountRef.current) return;
      const { clientWidth, clientHeight } = mountRef.current;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    const handleDoubleClick = (event: MouseEvent) => {
        if (!mouseRef.current || !cameraRef.current || !raycasterRef.current || !sceneRef.current || !mountRef.current) return;

        const rect = mountRef.current.getBoundingClientRect();
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObjects(sceneRef.current.children);

        if (intersects.length > 0) {
            const firstIntersect = intersects[0].object;
            if (firstIntersect.userData.taskId) {
                toggleTask(firstIntersect.userData.taskId);
                if (navigator.vibrate) navigator.vibrate(100);
            }
        }
    };
    currentMount.addEventListener('dblclick', handleDoubleClick);

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (scene.children.length > 2) { // more than just lights
        const towerGroup = scene.getObjectByName('tower');
        if(towerGroup) {
            towerGroup.rotation.y += 0.002;
        }
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('dblclick', handleDoubleClick);
      cancelAnimationFrame(animationFrameId);
      currentMount.removeChild(renderer.domElement);
    };
  }, [toggleTask]);

  useEffect(() => {
    if (!sceneRef.current || !cameraRef.current) return;

    const scene = sceneRef.current;
    
    // Clear existing tower
    const existingTower = scene.getObjectByName('tower');
    if (existingTower) {
      scene.remove(existingTower);
    }
    
    const towerGroup = new THREE.Group();
    towerGroup.name = 'tower';
    
    const blockHeight = 1;
    const blockWidth = 2;
    const geometry = new THREE.BoxGeometry(blockWidth, blockHeight, blockWidth);

    tasks.forEach((task, index) => {
      const color = task.completed ? 0x4ade80 : 0x7DF9FF;
      const material = new THREE.MeshStandardMaterial({ 
          color,
          metalness: 0.3,
          roughness: 0.6,
          transparent: true,
          opacity: task.completed ? 0.7 : 1.0,
      });

      if(task.completed) {
        material.emissive.setHex(0x4ade80);
        material.emissiveIntensity = 0.5;
      }

      const cube = new THREE.Mesh(geometry, material);
      cube.position.y = index * (blockHeight + 0.1) - (tasks.length * (blockHeight + 0.1) / 2) + blockHeight / 2;
      cube.userData = { taskId: task.id };
      towerGroup.add(cube);
    });

    scene.add(towerGroup);

    // Adjust camera to fit tower
    const newY = tasks.length > 0 ? (tasks.length * blockHeight) / 2 : 5;
    cameraRef.current.position.y = newY;
    cameraRef.current.lookAt(0, newY, 0);


  }, [tasks]);

  return <div ref={mountRef} className="h-full w-full cursor-crosshair" />;
}
