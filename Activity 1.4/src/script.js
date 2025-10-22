import * as THREE from 'three'
import './style.css'
import gsap from 'gsap'

console.log('Hello Three.js')
console.log(THREE)

// === Scene ===
const scene = new THREE.Scene()

// === Object - Pyramid ===
// Use ConeGeometry with 4 sides to make a pyramid
const geometry = new THREE.ConeGeometry(
  1,   // base radius (width)
  2,   // height
  4    // 4 sides = pyramid
)
const material = new THREE.MeshBasicMaterial({ color: 0x90ee90 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// === Sizes ===
const sizes = {
  width: 800,
  height: 600
}

// === Camera ===
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// === Canvas ===
const canvas = document.querySelector('canvas.webgl')

// === Renderer ===
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

// === Animation (Bouncing Pyramid) ===
const clock = new THREE.Clock()

// GSAP smooth movement
gsap.to(mesh.position, { duration: 1, delay: 1, x: 2 })

// Animation loop
const tick = () => {
  const elapsedTime = clock.getElapsedTime()
  mesh.position.x = Math.sin(elapsedTime * 2) // move left and right
  mesh.position.y = Math.cos(elapsedTime * 4) // move up and down

  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}
tick()
