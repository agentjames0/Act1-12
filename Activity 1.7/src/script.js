import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Object — Pyramid (manual BufferGeometry)
 */
const geometry = new THREE.BufferGeometry()

// Vertex positions (x, y, z)
const positions = new Float32Array([
    // Base (square)
    -1, 0, -1,   // 0
     1, 0, -1,   // 1
     1, 0,  1,   // 2
    -1, 0,  1,   // 3
    // Apex
     0, 1.5, 0   // 4
])

// Define triangles using vertex indices
const indices = [
    // Base (two triangles)
    0, 1, 2,
    0, 2, 3,

    // Sides
    0, 1, 4,
    1, 2, 4,
    2, 3, 4,
    3, 0, 4
]

// Apply attributes and indices
geometry.setIndex(indices)
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
geometry.computeVertexNormals()

// Material and mesh
const material = new THREE.MeshBasicMaterial({ color: 'yellow', wireframe: true })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Fullscreen toggle (double-click)
 */
window.addEventListener('dblclick', () =>
  !document.fullscreenElement
    ? canvas.requestFullscreen()
    : document.exitFullscreen()
)

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Optional rotation for nice view
    mesh.rotation.y = elapsedTime * 0.5

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
