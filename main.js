import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'stats.js';
import GUI from 'lil-gui';

const gui = new GUI();
gui.domElement.style.position = 'absolute';
gui.domElement.style.top = '0px';
gui.domElement.style.right = '0px';

const params = {
	color: 0x00ff00,
	rotationSpeed: 1
};

var stats = new Stats();
stats.showPanel( 0 ); // 0: fps, 1: ms, 2: mb, 3+: custom
stats.dom.style.position = 'absolute';
stats.dom.style.top = '0px';
stats.dom.style.left = '0px';
document.body.appendChild( stats.dom );


const scene = new THREE.Scene();
scene.background = new THREE.Color( 0x222222 );
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const controls = new OrbitControls( camera, renderer.domElement );
// controls.update() must be called after any manual changes to the camera's transform

const ambientLight = new THREE.AmbientLight( 0x404040 ); // soft white light
ambientLight.intensity = 0.5;
scene.add( ambientLight );
const sun = new THREE.DirectionalLight( 0xffffff, 1 );
sun.position.set( 1, 2, 3 );
scene.add( sun );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshStandardMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

// GUI folder - must come after cube is created
const folder = gui.addFolder( 'Cube' );
folder.addColor( params, 'color' ).onChange( value => {
	material.color.set( value );
} );
folder.add( params, 'rotationSpeed', 0, 5 );
folder.add(cube.position, 'x', -5, 5);
folder.add(cube.position, 'y', -5, 5);
folder.add(cube.position, 'z', -5, 5);
folder.open();

camera.position.z = 5;
controls.update();

window.addEventListener( 'resize', onWindowResize, false );

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize( window.innerWidth, window.innerHeight );
}

function animate( time ) {

  controls.update();
  cube.rotation.x = time / 2000 * params.rotationSpeed;
  cube.rotation.y = time / 1000 * params.rotationSpeed;

  stats.begin();
  renderer.render( scene, camera );
  stats.end();
}