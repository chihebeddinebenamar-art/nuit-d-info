import * as THREE from 'three';

// Variables globales
let scene, camera, renderer;
let particles, logoGroup, floatingObjects = [];
let mouseX = 0, mouseY = 0;
let raycaster, mouse = new THREE.Vector2();

// Initialisation
function init() {
    // Scène
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0D1117);
    scene.fog = new THREE.Fog(0x0D1117, 10, 50);

    // Caméra
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 15;
    camera.position.y = 2;

    // Rendu
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Lumières
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xFFC107, 1.0);
    directionalLight1.position.set(5, 5, 5);
    directionalLight1.castShadow = true;
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0x2196F3, 0.6);
    directionalLight2.position.set(-5, -5, -5);
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(0xFFC107, 1.2, 100);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x2196F3, 0.8, 100);
    pointLight2.position.set(-5, 3, 5);
    scene.add(pointLight2);

    // Créer le logo Linux stylisé en 3D
    createLinuxLogo();

    // Créer le système de particules
    createParticles();

    // Créer des objets flottants 3D
    createFloatingObjects();

    // Créer des lignes de connexion
    createConnectionLines();

    // Raycaster pour l'interaction
    raycaster = new THREE.Raycaster();

    // Gestionnaires d'événements
    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('click', onMouseClick);

    // Animation
    animate();
}

// Créer un logo Linux stylisé en 3D
function createLinuxLogo() {
    logoGroup = new THREE.Group();

    // Créer un tux stylisé avec des formes géométriques
    const bodyGeometry = new THREE.SphereGeometry(2, 32, 32);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xFFC107,
        metalness: 0.5,
        roughness: 0.5,
        emissive: 0xFFC107,
        emissiveIntensity: 0.3
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0;
    body.castShadow = true;
    logoGroup.add(body);

    // Ajouter des éléments décoratifs animés
    for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 3.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        const ringGeometry = new THREE.TorusGeometry(0.25, 0.08, 8, 16);
        const ringMaterial = new THREE.MeshStandardMaterial({
            color: 0x2196F3,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0x2196F3,
            emissiveIntensity: 0.3
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.set(x, Math.sin(i * 0.5) * 2.5, z);
        ring.rotation.x = Math.PI / 2;
        ring.userData = { baseY: Math.sin(i * 0.5) * 2.5, index: i };
        logoGroup.add(ring);
    }

    // Ajouter un anneau central avec animation
    const centralRing = new THREE.TorusGeometry(2.5, 0.2, 16, 32);
    const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.95,
        roughness: 0.05,
        emissive: 0x00BCD4,
        emissiveIntensity: 0.4
    });
    const ring = new THREE.Mesh(centralRing, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    logoGroup.add(ring);

    // Ajouter des cubes rotatifs autour
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 4.5;
        const cubeSize = 0.4;
        const cubeGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
        const cubeMaterial = new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0xFFC107 : 0x2196F3,
            metalness: 0.8,
            roughness: 0.2,
            emissive: i % 2 === 0 ? 0xFFC107 : 0x2196F3,
            emissiveIntensity: 0.2
        });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cube.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 2) * 1.5,
            Math.sin(angle) * radius
        );
        cube.userData = { angle: angle, radius: radius };
        logoGroup.add(cube);
    }

    scene.add(logoGroup);
}

// Créer un système de particules amélioré
function createParticles() {
    const particleCount = 2000;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0xFFC107); // Or Linux
    const color2 = new THREE.Color(0x2196F3); // Bleu moderne
    const color3 = new THREE.Color(0x00BCD4); // Cyan

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 120;
        positions[i + 1] = (Math.random() - 0.5) * 120;
        positions[i + 2] = (Math.random() - 0.5) * 120;

        velocities[i] = (Math.random() - 0.5) * 0.02;
        velocities[i + 1] = (Math.random() - 0.5) * 0.02;
        velocities[i + 2] = (Math.random() - 0.5) * 0.02;

        const rand = Math.random();
        let color;
        if (rand < 0.4) color = color1;
        else if (rand < 0.7) color = color2;
        else color = color3;
        
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particlesGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    particles.userData = { velocities: velocities };
    scene.add(particles);
}

// Créer des objets flottants 3D
function createFloatingObjects() {
    const objectCount = 15;
    const shapes = ['box', 'sphere', 'torus', 'octahedron', 'tetrahedron'];

    for (let i = 0; i < objectCount; i++) {
        const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
        let geometry, material, mesh;

        switch(shapeType) {
            case 'box':
                geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
                break;
            case 'sphere':
                geometry = new THREE.SphereGeometry(0.3, 16, 16);
                break;
            case 'torus':
                geometry = new THREE.TorusGeometry(0.3, 0.1, 8, 16);
                break;
            case 'octahedron':
                geometry = new THREE.OctahedronGeometry(0.4);
                break;
            case 'tetrahedron':
                geometry = new THREE.TetrahedronGeometry(0.4);
                break;
        }

        const color = Math.random() > 0.5 ? 0xFFC107 : 0x2196F3;
        material = new THREE.MeshStandardMaterial({
            color: color,
            metalness: 0.7,
            roughness: 0.3,
            emissive: color,
            emissiveIntensity: 0.2,
            transparent: true,
            opacity: 0.8
        });

        mesh = new THREE.Mesh(geometry, material);
        
        // Position aléatoire
        mesh.position.set(
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40
        );

        // Données pour animation
        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            },
            floatSpeed: Math.random() * 0.01 + 0.005,
            floatAmplitude: Math.random() * 2 + 1,
            baseY: mesh.position.y
        };

        floatingObjects.push(mesh);
        scene.add(mesh);
    }
}

// Créer des lignes de connexion entre objets
function createConnectionLines() {
    const lineCount = 8;
    const lineGroup = new THREE.Group();

    for (let i = 0; i < lineCount; i++) {
        const points = [];
        const numPoints = 5;
        
        for (let j = 0; j < numPoints; j++) {
            points.push(new THREE.Vector3(
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 30
            ));
        }

        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color: Math.random() > 0.5 ? 0xFFC107 : 0x2196F3,
            transparent: true,
            opacity: 0.3
        });

        const line = new THREE.Line(geometry, material);
        line.userData = { points: points, time: Math.random() * Math.PI * 2 };
        lineGroup.add(line);
    }

    scene.add(lineGroup);
    scene.userData.lineGroup = lineGroup;
}

// Animation
function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    // Rotation du logo avec animations améliorées
    if (logoGroup) {
        logoGroup.rotation.y += 0.003;
        logoGroup.rotation.x = Math.sin(time * 0.5) * 0.1;
        
        // Suivre la souris de manière plus fluide
        const targetRotationY = mouseX * 0.3;
        logoGroup.rotation.y += (targetRotationY - logoGroup.rotation.y) * 0.02;

        // Animer les anneaux
        logoGroup.children.forEach((child, index) => {
            if (child.userData && child.userData.baseY !== undefined) {
                child.position.y = child.userData.baseY + Math.sin(time * 2 + child.userData.index) * 0.5;
                child.rotation.z += 0.01;
            }
            // Animer les cubes
            if (child.userData && child.userData.angle !== undefined) {
                const angle = child.userData.angle + time * 0.5;
                child.position.x = Math.cos(angle) * child.userData.radius;
                child.position.z = Math.sin(angle) * child.userData.radius;
                child.rotation.x += 0.02;
                child.rotation.y += 0.02;
            }
        });
    }

    // Animation des particules améliorée
    if (particles) {
        particles.rotation.y += 0.0003;
        const positions = particles.geometry.attributes.position.array;
        const velocities = particles.userData.velocities;
        
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] += velocities[i];
            positions[i + 1] += velocities[i + 1] + Math.sin(time + positions[i] * 0.01) * 0.001;
            positions[i + 2] += velocities[i + 2];

            // Réinitialiser si trop loin
            if (Math.abs(positions[i]) > 60) velocities[i] *= -1;
            if (Math.abs(positions[i + 1]) > 60) velocities[i + 1] *= -1;
            if (Math.abs(positions[i + 2]) > 60) velocities[i + 2] *= -1;
        }
        particles.geometry.attributes.position.needsUpdate = true;
    }

    // Animation des objets flottants
    floatingObjects.forEach(obj => {
        obj.rotation.x += obj.userData.rotationSpeed.x;
        obj.rotation.y += obj.userData.rotationSpeed.y;
        obj.rotation.z += obj.userData.rotationSpeed.z;
        
        obj.position.y = obj.userData.baseY + Math.sin(time * obj.userData.floatSpeed + obj.position.x) * obj.userData.floatAmplitude;
        
        // Rotation orbitale autour du centre
        const angle = time * 0.1 + obj.position.x * 0.1;
        obj.position.x += Math.cos(angle) * 0.01;
        obj.position.z += Math.sin(angle) * 0.01;
    });

    // Animation des lignes de connexion
    if (scene.userData.lineGroup) {
        scene.userData.lineGroup.children.forEach((line, index) => {
            line.userData.time += 0.01;
            const points = line.userData.points;
            points.forEach((point, i) => {
                point.y += Math.sin(line.userData.time + i) * 0.02;
            });
            line.geometry.setFromPoints(points);
        });
    }

    // Animation de la caméra avec effet parallaxe
    camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.05;
    camera.position.z = 15 + Math.sin(time * 0.3) * 2;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

// Gestion du redimensionnement
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Gestion du mouvement de la souris
function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    
    // Mettre à jour le raycaster
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

// Gestion du clic pour interaction
function onMouseClick(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(floatingObjects);

    if (intersects.length > 0) {
        const object = intersects[0].object;
        // Effet de pulsation au clic
        const originalScale = object.scale.x;
        object.scale.set(originalScale * 1.5, originalScale * 1.5, originalScale * 1.5);
        
        setTimeout(() => {
            object.scale.set(originalScale, originalScale, originalScale);
        }, 200);
    }
}

// Démarrer l'application
init();
