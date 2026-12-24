const fs=require('fs')
const code=fs.readFileSync('app.js','utf8').replaceAll('</script','<\\/script')
const cv=fs.readFileSync('Ha-My-CV.pdf').toString('base64')
fs.writeFileSync('index.html',fs.readFileSync('template.html','utf8').replace('/*FRAMES*/',fs.readFileSync('frames.css','utf8').trim()).replace('<!--bundle-->',()=>'<script id="bundle">window.cvFile="data:application/pdf;base64,'+cv+'";'+code+'</script>'))


