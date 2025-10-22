import * as THREE from 'three'

console.log('Hello Three.js')
console.log(THREE)

// Scene
const scene = new THREE.Scene()

// Pyramid shape (a cone with 4 sides)
const geometry = new THREE.ConeGeometry(1, 2, 4) // radius, height, 4 sides for pyramid
const material = new THREE.MeshBasicMaterial({ color: 0x90ee90 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Size sa shape og background 
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

// Render!
renderer.render(scene, camera)
