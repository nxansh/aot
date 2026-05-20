import * as THREE from 'three';



// SCENE

const scene = new THREE.Scene();

scene.fog = new THREE.Fog(0x000000,20,180);



// CAMERA

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0,8,18);



// RENDERER

const renderer = new THREE.WebGLRenderer({
  canvas:document.querySelector('#bg'),
  antialias:true
});

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

renderer.setPixelRatio(window.devicePixelRatio);

renderer.shadowMap.enabled = true;





// LIGHTS

const ambientLight =
new THREE.AmbientLight(0xffffff,0.4);

scene.add(ambientLight);



const moonLight =
new THREE.DirectionalLight(0x88ccff,2);

moonLight.position.set(30,50,20);

moonLight.castShadow = true;

scene.add(moonLight);





// GROUND

const groundGeometry =
new THREE.PlaneGeometry(1000,1000);

const groundMaterial =
new THREE.MeshStandardMaterial({
  color:0x111111
});

const ground =
new THREE.Mesh(
  groundGeometry,
  groundMaterial
);

ground.rotation.x = -Math.PI / 2;

ground.receiveShadow = true;

scene.add(ground);





// PLAYER

const playerGroup = new THREE.Group();

scene.add(playerGroup);



const playerGeometry =
new THREE.BoxGeometry(2,5,2);

const playerMaterial =
new THREE.MeshStandardMaterial({
  color:0x00ffff,
  emissive:0x00ffff,
  emissiveIntensity:0.5
});

const player =
new THREE.Mesh(
  playerGeometry,
  playerMaterial
);

player.position.y = 3;

player.castShadow = true;

playerGroup.add(player);





// SWORD

const swordGeometry =
new THREE.BoxGeometry(0.3,3,0.3);

const swordMaterial =
new THREE.MeshStandardMaterial({
  color:0xffffff,
  emissive:0x444444
});

const sword =
new THREE.Mesh(
  swordGeometry,
  swordMaterial
);

sword.position.set(1.5,3,0);

sword.rotation.z = -0.5;

playerGroup.add(sword);





// ENEMY

const enemyGeometry =
new THREE.BoxGeometry(4,8,4);

const enemyMaterial =
new THREE.MeshStandardMaterial({
  color:0xff3333,
  emissive:0x550000
});

const enemy =
new THREE.Mesh(
  enemyGeometry,
  enemyMaterial
);

enemy.position.set(0,4,-30);

enemy.castShadow = true;

scene.add(enemy);

let enemyHealth = 100;





// ENEMY HEALTH BAR

const enemyBar =
document.createElement('div');

enemyBar.style.position = 'fixed';

enemyBar.style.top = '20px';

enemyBar.style.left = '50%';

enemyBar.style.transform = 'translateX(-50%)';

enemyBar.style.width = '300px';

enemyBar.style.height = '25px';

enemyBar.style.background = '#222';

enemyBar.style.border = '2px solid white';

enemyBar.style.zIndex = '999';

document.body.appendChild(enemyBar);



const enemyFill =
document.createElement('div');

enemyFill.style.width = '100%';

enemyFill.style.height = '100%';

enemyFill.style.background = 'red';

enemyBar.appendChild(enemyFill);





// BUILDINGS

for(let i=0;i<250;i++){

  const height =
  Math.random() * 40 + 10;

  const geometry =
  new THREE.BoxGeometry(
    10,
    height,
    10
  );

  const material =
  new THREE.MeshStandardMaterial({
    color:0x1c1c1c
  });

  const building =
  new THREE.Mesh(
    geometry,
    material
  );

  building.position.x =
  (Math.random() - 0.5) * 800;

  building.position.z =
  (Math.random() - 0.5) * 800;

  building.position.y =
  height / 2;

  building.castShadow = true;

  scene.add(building);
}





// CONTROLS

const keys = {};

document.addEventListener('keydown',(e)=>{

  keys[e.key.toLowerCase()] = true;



  // ATTACK

  if(e.key.toLowerCase() === 'f'){

    attack();

  }

});

document.addEventListener('keyup',(e)=>{

  keys[e.key.toLowerCase()] = false;

});





// PLAYER MOVEMENT

let speed = 0.4;

function movePlayer(){

  if(keys['shift']){

    speed = 0.8;

  }else{

    speed = 0.4;
  }



  if(keys['w']){

    playerGroup.position.z -= speed;
  }

  if(keys['s']){

    playerGroup.position.z += speed;
  }

  if(keys['a']){

    playerGroup.position.x -= speed;
  }

  if(keys['d']){

    playerGroup.position.x += speed;
  }

}





// CAMERA FOLLOW

function updateCamera(){

  camera.position.x =
  playerGroup.position.x;

  camera.position.z =
  playerGroup.position.z + 18;

  camera.lookAt(playerGroup.position);

}





// ATTACK SYSTEM

let attacking = false;

function attack(){

  if(attacking) return;

  attacking = true;



  // SWORD ANIMATION

  sword.rotation.z = 1.5;



  // SLASH EFFECT

  const slashGeometry =
  new THREE.BoxGeometry(4,0.2,1);

  const slashMaterial =
  new THREE.MeshBasicMaterial({
    color:0x00ffff
  });

  const slash =
  new THREE.Mesh(
    slashGeometry,
    slashMaterial
  );

  slash.position.copy(
    playerGroup.position
  );

  slash.position.z -= 4;

  slash.position.y = 3;

  scene.add(slash);



  setTimeout(()=>{

    scene.remove(slash);

  },100);




  // DAMAGE SYSTEM

  const distance =
  playerGroup.position.distanceTo(
    enemy.position
  );

  if(distance < 10){

    enemyHealth -= 10;

    enemyFill.style.width =
    enemyHealth + '%';



    enemy.material.color.set(0xffffff);

    setTimeout(()=>{

      enemy.material.color.set(0xff3333);

    },100);




    // ENEMY DEATH

    if(enemyHealth <= 0){

      scene.remove(enemy);

      enemyBar.style.display = 'none';

    }

  }




  setTimeout(()=>{

    sword.rotation.z = -0.5;

    attacking = false;

  },200);

}





// MENU START

const startBtn =
document.getElementById('startBtn');

const menu =
document.querySelector('.main-menu');

startBtn.addEventListener('click',()=>{

  menu.style.display = 'none';

});





// ANIMATION LOOP

function animate(){

  requestAnimationFrame(animate);

  movePlayer();

  updateCamera();

  renderer.render(scene,camera);

}

animate();





// RESIZE

window.addEventListener('resize',()=>{

  camera.aspect =
  window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

});