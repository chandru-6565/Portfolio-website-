const projects = [
  {title:"Smart Home Automation", desc:"Control lights and devices remotely using Raspberry Pi & MQTT", tech:"Raspberry Pi, MQTT, Python", link:"#"},
  {title:"IoT Weather Station", desc:"Real-time weather monitoring using Arduino sensors", tech:"Arduino, Sensors, Python", link:"#"},
  {title:"Industrial IoT Monitor", desc:"Monitoring machine parameters via cloud dashboards", tech:"ESP32, MQTT, Node-RED", link:"#"},
  {title:"IoT Energy Tracker", desc:"Track energy consumption of home appliances", tech:"Raspberry Pi, Python, Cloud API", link:"#"},
];

function loadProjects(){
  const container = document.getElementById('project-list');
  projects.forEach(p=>{
    const div = document.createElement('div');
    div.className='col-md-6';
    div.innerHTML=`<div class="card p-3">
      <h5>${p.title}</h5>
      <p>${p.desc}</p>
      <p><b>Tech:</b> ${p.tech}</p>
      <a href="${p.link}" target="_blank">View Project</a>
    </div>`;
    container.appendChild(div);
  });
}

function sendMail(e){e.preventDefault();alert('Demo-only. Configure backend or EmailJS for real sending.')}

document.addEventListener('DOMContentLoaded', loadProjects);
