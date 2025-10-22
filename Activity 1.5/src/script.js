import * as THREE from 'three'
import './style.css'
import gsap from 'gsap'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

console.log('Hello Three.js')
console.log(THREE)

// === Scene ===
const scene = new THREE.Scene()

// === Object - Pyramid ===
// Using ConeGeometry with 4 sides to make a pyramid
const geometry = new THREE.ConeGeometry(1, 2, 4) // radius, height, 4 sides = pyramid
const material = new THREE.MeshBasicMaterial({ color: 0x90ee90 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// === Size and background ===
const sizes = {
  width: 800,
  height: 600
}

// === Camera ===
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 1, 100)
camera.position.z = 3
camera.lookAt(mesh.position)
scene.add(camera)

// === Canvas ===
const canvas = document.querySelector('canvas.webgl')

// === Renderer ===
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

// === Controls (OrbitControls) ===
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true // smoother movement

// === Animation Loop ===
const tick = () => {
  controls.update()              // updates OrbitControls for damping
  renderer.render(scene, camera) // draw the scene
  window.requestAnimationFrame(tick) // repeat forever
}
tick()
