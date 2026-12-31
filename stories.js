(() => {
  // Add an item with a unique id and ISO sort date. The first three appear on both pages.
  // When a post is public, add linkedin: "https://www.linkedin.com/posts/..." to its entry.
  const stories = [
    {
      id:'hawaii', date:'2026-12', when:'Dec 2026', category:'Presentations',
      title:'Taking CyPHER to Hawaii', cover:'hawaii-group.webp',
      alt:'A group photo at the Asia-Pacific Center for Security Studies during our Hawaii trip',
      lead:'I presented CyPHER at U.S. Indo-Pacific Command in Hawaii. The most useful part was hearing what analysts would do with it the next morning.',
      body:['We brought a prototype that searches 5,154 Chinese-language documents. An analyst can follow a result back to the original passage and see where other outlets repeated it.',
      'Two questions came out of those conversations that I want us to answer well. What’s new since yesterday? And when did someone first use that phrase? Those questions are guiding our work on daily collection and historical comparisons.'],
      url:'projects.html#cypher-details', label:'Explore CyPHER'
    },
    {
      id:'vaela-research', date:'2026-12', when:'Dec 2026', category:'Research',
      title:'Measuring color at Vaela', cover:'swatches',
      lead:'Two brands can call a shade “rose” and mean very different colors. I’m testing how well a neural network can measure that difference.',
      body:['At Vaela, I use a formula called CIEDE2000 to estimate how different two colors look. I trained a neural network to approximate it, which raised a question about what counts as a good match.',
      'A model can rank every shade in the right order and still predict a distance twice as large as it should. I’m looking at both the ranking and the size of the errors on unfamiliar pairs. This study is still in progress.'],
      url:'research.html#color', label:'Read the research note'
    },
    {
      id:'h4d', date:'2026-09', when:'Fall 2026', category:'Leadership',
      title:'Hacking for Defense at UF', cover:'tower.webp', alt:'A rainbow above Century Tower at UF',
      lead:'I started leading a five-person team at UF. We wanted to know how analysts tell a change in official language from a wave of reprints.',
      body:['Over the semester, I led 64 interviews with people in government, industry and academia. A search result can tell you how many times a phrase appears. It takes more work to see how many independent sources actually said it.',
      'That distinction shaped CyPHER. We built the first version around the passage behind each result so analysts could check the evidence themselves.'],
      url:'research.html#sources-note',label:'Read the engineering note'
    },
    {
      id:'vaela-kdd', date:'2026-03', when:'Spring 2026', category:'Startups',
      title:'Vaela at the KDD accelerator', cover:'palette',
      lead:'I took Vaela through KDD while building a styling app with a team of five.',
      body:['The product started with a question you might ask at a cosmetics counter. How do I find this exact shade in another brand? I built a search system that compares the colors directly.',
      'I also pitched Vaela to four investors and participated in UF IGNITE and the UF Innovation Hub.'],
      url:'projects.html#vaela-details',label:'Explore Vaela'
    },
    {
      id:'uf', date:'2025-08', when:'Aug 2025', category:'Education',
      title:'Starting my master’s at UF', cover:'university',
      lead:'I began my M.S. in Artificial Intelligence Systems at the University of Florida.',
      body:['My first semester included machine learning, AI systems and computational photography. I’m now a student representative on the curriculum board, where I review how our courses prepare students for research and engineering jobs.'],
      url:'about.html#leadership',label:'Student leadership'
    },
    {
      id:'voice', date:'2025-06', when:'Jun 2025', category:'Work',
      title:'A new role in MLOps', cover:'signal',
      lead:'I joined Voicd as an MLOps Assistant to work on models after deployment.',
      body:['When a model gives an unexpected result, I trace it back through the pipeline to find the first step where something went wrong. I also test how deployed models handle new tasks.'],
      url:'https://www.voicd.com/',label:'Visit Voicd'
    },
    {
      id:'rollins', date:'2025-05', when:'May 2025', category:'Education',
      title:'Graduating from Rollins', cover:'freestyle.webp',alt:'Swimming freestyle in competition',
      lead:'I finished my degree in computer science and biochemistry and wrapped up my time on the varsity swim team.',
      body:['I also minored in business management. One of my favorite memories from Rollins is receiving the Tar Award, which recognizes leadership and character on the swim team.'],
      url:'about.html#my-story',label:'My swimming story'
    },
    {
      id:'presidents-list', date:'2024-12', when:'Fall 2024', category:'Awards',
      title:'President’s List at Rollins', cover:'rollins',
      lead:'I made the President’s List during the fall semester of my senior year.',
      body:['I was balancing two majors, a business management minor and varsity swimming. I’m proud of how that semester turned out.'],
      url:'Davis_Carson_CV.pdf',label:'View honors in my CV'
    },
    {
      id:'medicine', date:'2023', when:'2023', category:'Research',
      title:'Two projects in medicine', cover:'clinical',
      lead:'I tested a diagnostic prototype with clinicians and built a study tool for medical students.',
      body:['Physicians and nurses tried the first prototype on simulated cases. It took a list of symptoms and suggested diagnoses to consider.',
      'The second tool gave medical students feedback on their answers using medical reference material.'],
      url:'projects.html#medicine',label:'See the medical projects'
    },
    {
      id:'duke', date:'2022-08', when:'Summer 2022', category:'Research',
      title:'A summer in the Sanders Lab', cover:'lab',
      lead:'I joined a Parkinson’s disease research team at Duke University School of Medicine.',
      body:['I studied the role of LRRK2 in Parkinson’s disease and evaluated methods for isolating extracellular mitochondrial DNA. It was one of my first opportunities to work in a research lab.'],
      url:'index.html#cv',label:'Experience and education'
    },
    {
      id:'determination', date:'2020', when:'2020', category:'Awards',
      title:'Andy Carver Determination Award', cover:'pool',
      lead:'I received the Andy Carver Determination Award from North Carolina Swimming.',
      body:['What I enjoyed most about practice was getting another chance every lap. I could make a small adjustment to my stroke and immediately feel whether it helped.'],
      url:'about.html#my-story',label:'My swimming story'
    }
  ].sort((a,b) => b.date.localeCompare(a.date));

  const archive = document.querySelector('#archive');
  const latest = document.querySelector('[data-latest]');
  const external = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6L10 14m0-9H5v14h14v-5"/></svg>';
  const doc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/></svg>';
  function art(s){
    if(s.cover.endsWith('.webp')) return '<img src="'+s.cover+'" alt="'+s.alt+'">';
    if(s.cover==='swatches'||s.cover==='palette')return '<span class="chips" aria-hidden="true">'+ '<i></i>'.repeat(7)+'</span>';
    const marks={university:'UF',rollins:'Rollins',clinical:'✚',lab:'DNA',pool:'',signal:''};
    return '<span aria-hidden="true" class="mark">'+marks[s.cover]+'</span>';
  }
  function links(s){
    return '<a href="'+s.url+'" title="'+s.label+'" aria-label="'+s.label+'">'+(s.url.startsWith('https:')?external:doc)+'</a>'+
      (s.linkedin?'<a href="'+s.linkedin+'" aria-label="LinkedIn post" title="LinkedIn post">in</a>':'');
  }
  function card(s, tag){
    const n=document.createElement('article');
    n.className='update'; n.dataset.cat=s.category;
    if(archive)n.id=s.id;
    const path='news.html#'+s.id;
    n.innerHTML='<a class="cover '+s.cover.split('.')[0]+'" tabindex="-1" aria-hidden="true" href="'+path+'">'+art(s)+'</a>'+
      '<div class="update-copy"><div class="update-line"><'+tag+'><a href="'+path+'">'+s.title+'</a></'+tag+'><time>'+s.when+'</time></div><p>'+s.lead+'</p>'+
      '<div class="update-end"><a href="'+path+'" aria-label="Read story — '+s.title+'">Read story</a>'+links(s)+'<span>'+s.category+'</span></div></div>';
    return n;
  }
  stories.slice(0,3).forEach(s=>latest.append(card(s,archive?'h2':'h3')));
  if(!archive)return;
  const older=stories.slice(3);
  older.forEach(s=>archive.append(card(s,'h3')));
  const menu=document.getElementById('filters');
  function filter(cat){
    for(const b of menu.children)b.setAttribute('aria-pressed',String(b.textContent===cat));
    for(const n of archive.children)n.hidden=cat!=='All' && cat!==n.dataset.cat;
  }
  for(const cat of ['All',...Array.from(new Set(older.map(s=>s.category))).sort()]){
    const button=document.createElement('button');
    button.textContent=cat; button.onclick=()=>filter(cat);
    menu.append(button);
  }
  filter('All');
  const reader=document.getElementById('reader');
  const content=document.getElementById('story-content');
  function route(){
    const s=stories.find(row=>'#'+row.id===location.hash);
    if(!s){if(reader.open)reader.close();return}
    if(document.getElementById(s.id).hidden)filter('All');
    content.innerHTML='<time>'+s.when+' · '+s.category+'</time><h2 id="story-title">'+s.title+'</h2>'+
      '<div class="cover '+s.cover.split('.')[0]+'">'+art(s)+'</div>'+
      [s.lead,...s.body].map(p=>'<p>'+p+'</p>').join('')+
      '<a href="'+s.url+'">'+s.label+' →</a>'+(s.linkedin?' · <a href="'+s.linkedin+'">Read on LinkedIn</a>':'');
    if(!reader.open)reader.showModal();
    reader.scrollTop=0;
  }
  document.querySelector('main').addEventListener('click',e=>{
    const a=e.target.closest('.update a[href^="news.html#"]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    history.pushState({story:true},'',a.hash);
    route();
  });
  reader.addEventListener('close',()=>{
    if(!stories.some(s=>'#'+s.id===location.hash))return;
    if(history.state?.story)history.back();
    else history.replaceState(null,'',location.pathname+location.search);
  });
  reader.onclick=e=>{if(e.target===reader){
    const r=reader.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reader.close();
  }};
  addEventListener('hashchange',route);
  route();
})();
