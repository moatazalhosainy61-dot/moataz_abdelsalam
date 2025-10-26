document.addEventListener('DOMContentLoaded', ()=>{
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  if(menuToggle) menuToggle.addEventListener('click', ()=> { siteNav.style.display = siteNav.style.display === 'flex' ? 'none' : 'flex'; });

  // auto-load images from folders (no JSON required)
  function listImages(){
    return new Promise((resolve)=>{
      const images = [];
      const possible = ['projects/data/IMG_9999.webp','projects/data/IMG3_535.png','projects/data/IMG_333.png'];
      let checked = 0;
      possible.forEach(p=>{
        fetch(p,{cache:'no-store'}).then(r=>{ if(r.ok) images.push(p); }).catch(()=>{}).finally(()=>{ checked++; if(checked===possible.length) resolve(images); });
      });
    });
  }

  function populateGallery(id, list){
    const container = document.getElementById(id);
    container.innerHTML='';
    if(!list || list.length===0){ container.innerHTML='<div class="empty-note">No items yet</div>'; return; }
    list.forEach(src=>{
      const card=document.createElement('div'); card.className='proj-card';
      const img=document.createElement('img'); img.src=src; img.alt='project image'; img.addEventListener('click', ()=> openModal(src));
      card.appendChild(img); container.appendChild(card);
    });
  }

  const modal=document.getElementById('image-modal');
  const modalImg=document.getElementById('modal-img');
  const modalClose=document.getElementById('modal-close');
  function openModal(src){ modalImg.src=src; modal.style.display='flex'; }
  modalClose && modalClose.addEventListener('click', ()=> modal.style.display='none');
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.style.display='none'; });

  (async function init(){
    const dataImgs = await listImages();
    populateGallery('data-gallery', dataImgs);

    // show profile image if exists
    fetch('IMG_profile.jpeg',{cache:'no-store'}).then(r=>{ if(r.ok){ document.getElementById('photo-slot').innerHTML='<img src="IMG_profile.jpeg" alt="profile" class="profile-img">'; } }).catch(()=>{});

    // Edit button behavior: open local folder on supported environments (only works in some desktop setups)
    const editBtn = document.getElementById('edit-btn');
    if(editBtn){
      editBtn.addEventListener('click', ()=>{
        alert('To edit your portfolio: open the unzipped folder on your computer and add images into projects/data, projects/design, or projects/certificates. Then refresh this page.');
      });
    }
  })();

  // sticky header small behavior
  let lastScroll=0; const header=document.querySelector('.site-header'); window.addEventListener('scroll', ()=>{ const cur=window.pageYOffset; if(cur>lastScroll && cur>80){ header.style.transform='translateY(-6px)'; header.style.transition='transform .25s ease'; } else { header.style.transform='translateY(0)'; } lastScroll=cur; });
});