const fs=require('fs')
const code=fs.readFileSync('app.js','utf8').replaceAll('</script','<\\/script')
const portrait=fs.readFileSync('src/portrait.webp').toString('base64')
const about=fs.readFileSync('src/about.webp').toString('base64')
const preview=fs.readFileSync('src/cv-preview.png').toString('base64')
const profile=fs.readFileSync('src/baby-boo.webp').toString('base64')
const spotlight=fs.readFileSync('src/top-view.webp').toString('base64')
const cv=fs.readFileSync('Ha-My-CV.pdf').toString('base64')
fs.writeFileSync('index.html',fs.readFileSync('template.html','utf8').replace('/*FRAMES*/',fs.readFileSync('frames.css','utf8').trim().replace('FONT_DATA',fs.readFileSync('node_modules/@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2').toString('base64'))).replace('<!--bundle-->',()=>'<script id="bundle">window.homePortrait="data:image/webp;base64,'+portrait+'";window.aboutPortrait="data:image/webp;base64,'+about+'";window.cvPreview="data:image/png;base64,'+preview+'";window.babyBoo="data:image/webp;base64,'+profile+'";window.spotlight="data:image/webp;base64,'+spotlight+'";window.babyInsights="data:image/jpeg;base64,'+fs.readFileSync('topinsignt.jpg').toString('base64')+'";window.cvFile="data:application/pdf;base64,'+cv+'";'+code+'</script>'))


