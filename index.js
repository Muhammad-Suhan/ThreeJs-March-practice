import * as THREE from 'three';
import { OrbitControls } from "jsm/controls/OrbitControls.js";

// Loader
const loader = new THREE.TextureLoader();
// Scene and Camera
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.01, 1000);
camera.position.z = 2;
scene.add(camera);
// Renderer
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
// Element
const geo = new THREE.IcosahedronGeometry(1, 16);
const material = new THREE.MeshStandardMaterial({
    map: loader.load('./acets/mars.jpg')
})
const marchMesh = new THREE.Mesh(geo, material);
scene.add(marchMesh);
const marcCloudMat = new THREE.MeshBasicMaterial({
    map: loader.load('./acets/earth_clouds.jpg'),
    transparent: true,
    opacity: 0.06,
    blending: THREE.AdditiveBlending
})
const marchCloud = new THREE.Mesh(geo, marcCloudMat);
marchCloud.scale.setScalar(1.05)
scene.add(marchCloud)
// Light
const light = new THREE.HemisphereLight(0xFFFFFF, 0xAAAAAA);
scene.add(light);
// Orbit Controls
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true; // for smooth 
controls.dampingFactor = 0.03;

// Resize handler (Responsive)
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
// Animation
function animate(){
    requestAnimationFrame(animate);
    marchMesh.rotation.y += 0.005
    marchMesh.rotation.x += 0.005
    marchCloud.rotation.y += 0.002
    marchCloud.rotation.x += 0.002
    controls.update();
    renderer.render(scene, camera)
}
animate()