import * as THREE from 'three';
import { player } from './components/Player'
import { Camera } from './components/Camera'
import { Renderer } from './components/Renderer'
import './style.css';
import { initializeMap, map } from './components/Map';

const scene = new THREE.Scene();
scene.add(player)
scene.add(map);

const ambientLight = new THREE.AmbientLight();
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight();
dirLight.position.set(-100, -100, 200);
// target is by default 0 0 0
scene.add(dirLight);

const camera = Camera();
scene.add(camera);

initializeGame();

function initializeGame() {
  initializeMap();
}

const renderer = Renderer();
renderer.render(scene, camera);