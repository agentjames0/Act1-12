import * as THREE from 'three'

// === SCENE ===
const scene = new THREE.Scene()

// === OBJECT (Pyramid) ===
const geometry = new THREE.ConeGeometry(1, 2, 4) // radius, height, 4 sides = pyramid
const material = new THREE.MeshBasicMaterial({ color: 0x90ee90 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// === AXES HELPER ===
const axesHelper = new THREE.AxesHelper(2)
scene.add(axesHelper)

// === CAMERA ===
const sizes = {
  width: 800,
  height: 600
}

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// === RENDERER ===
const canvas = document.querySelector('canvas.webgl')
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setClearColor(0x000000) // black background

// === RENDER SCENE ===
renderer.render(scene, camera)
