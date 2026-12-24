const fs=require('fs')
const dir='ha-my-portfolio'
fs.mkdirSync(dir,{recursive:true})
const html=fs.readFileSync('index.html','utf8').replace('<script id="bundle">','<script>window.portfolioPhotos={}</script><script id="bundle">').replace(/Date of Birth: 18\/03\/2004\n/g,'')
fs.writeFileSync(dir+'/index.html',html)
console.log(html.includes('18/03/2004'))

