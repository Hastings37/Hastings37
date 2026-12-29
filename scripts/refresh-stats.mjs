// Run "node scripts/refresh-stats.mjs" from the profile repo. Public data only.
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const user = 'Hastings37'
const read = url => execFileSync('curl', ['-fsSL','--max-time','20','--retry','2',url], {encoding:'utf8'})
// Actions supplies a repository-scoped token. Local runs can use anonymous public data.
const token = process.env.GITHUB_TOKEN
async function api(path, body) {
  const url = 'https://api.github.com/' + path
  if (!token) return JSON.parse(read(url))
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000)
  })
  if (!response.ok) throw new Error(`GitHub ${path} returned ${response.status}`)
  return response.json()
}

const account = await api('users/' + user)
const repos = []
for (let page=1; ; page++) {
  const batch = await api(`users/${user}/repos?type=owner&per_page=100&page=${page}`)
  repos.push(...batch.filter(repo => !repo.private))
  if (batch.length < 100) break
}
assert.equal(account.public_repos, repos.length)
assert.equal(new Set(repos.map(r => r.id)).size, repos.length)
const stars = repos.reduce((n,r) => n + r.stargazers_count, 0)
const bytes = {}
for (const repo of repos.filter(r => !r.fork)) {
  for (const [lang, size] of Object.entries(await api('repos/' + repo.full_name + '/languages'))) {
    bytes[lang] = (bytes[lang] || 0) + size
  }
}
const total = Object.values(bytes).reduce((a,b) => a+b,0)
const languages = Object.entries(bytes).sort((a,b) => b[1]-a[1])
if (languages.length>6) {
  const rest = languages.splice(5)
  languages.push(['Other',rest.reduce((s,[,n])=>s+n,0)])
}
async function activity() {
  if (token) {
    try {
      const {data, errors} = await api('graphql', {
        query: `query($login:String!) {
          user(login:$login) { contributionsCollection { contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount } }
          } } }
        }`,
        variables: {login:user}
      })
      if (errors?.length) throw new Error(errors[0].message)
      const calendar = data.user.contributionsCollection.contributionCalendar
      const days = calendar.weeks.flatMap(week =>
        week.contributionDays.map(day => [day.date,day.contributionCount]))
      return {days, contributions:calendar.totalContributions}
    } catch (err) {
      console.warn('Using the public contribution calendar instead of GraphQL.', err.message)
    }
  }
  const calendar = read('https://github.com/users/' + user + '/contributions')
  const days = [...calendar.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d+)"/g)]
    .map(([,date,level]) => [date,+level]).sort()
  const contributions = Number(calendar.match(/([\d,]+)\s+contributions?\s+in the last year/)[1].replaceAll(',',''))
  return {days, contributions}
}
const {days, contributions} = await activity()
assert(days.length >= 365 && total > 0 && Number.isFinite(contributions))
const date = day => new Date(day+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
const end = days.at(-1)[0]
const active = days.filter(([,level]) => level>0).length
const rows = [
  ['Stars earned', stars, 'M10 1l3 6 6 .9-4.6 4.5 1 6L10 15.6l-5.4 2.8 1-6L1 7.9 7 7z'],
  ['Contributions¹', contributions, 'M2 10h3m10 0h3M5 10a5 5 0 1 0 10 0 5 5 0 1 0-10 0'],
  ['Active days¹',active,'M3 5h14v13H3zM3 9h14M6 2v5m8-5v5'],
  ['Followers',account.followers,'M10 2a4 4 0 1 0 0 8 4 4 0 1 0 0-8M3 18a7 6 0 0 1 14 0']
]
const colors={Python:'#3572A5',TypeScript:'#3178c6',JavaScript:'#f1d64b',CSS:'#663399',HTML:'#e34c26'}
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
const text = (x,y,value,cls='') => `<text x="${x}" y="${y}" class="${cls}">${escape(value)}</text>`
const left = `
  ${text(24,36,"Jieheng's GitHub Stats",'heading')}
  ${rows.map(([key,value,path],i)=>`<g transform="translate(24 ${54+i*26})">
    <path d="${path}" fill="none" stroke="#a47ae8" stroke-width="1.7" stroke-linejoin="round"/>
    ${text(28,15,key)}${text(218,15,value,'number')}</g>`).join('\n  ')}
  <circle cx="345" cy="98" r="41" fill="none" stroke="#b693ef" stroke-width="6"/>
  ${text(345,102,repos.length,'count')}${text(345,119,'repos','center')}
  ${text(24,176,'¹ 12 months ending '+date(end)+', '+end.slice(0,4),'small')}`
let x=22
const bar = languages.map(([name,amount])=>{
  const w=320*amount/total
  const rect=`<rect x="${x}" y="55" width="${w}" height="10" fill="${colors[name] || '#999'}"/>`
  x+=w
  return rect
}).join('')
const right = `
  ${text(22,36,'Most Used Languages','heading')}
  <clipPath id="bar"><rect x="22" y="55" width="320" height="10" rx="5"/></clipPath>
  <g clip-path="url(#bar)">${bar}</g>
  ${languages.map(([name,size],i)=>{
    const x=28+171*(i%2),y=92+26*Math.floor(i/2)
    return `<circle cx="${x}" cy="${y-4}" r="5.5" fill="${colors[name]||'#999'}"/>`+text(x+13,y,name+' '+(100*size/total).toFixed(1)+'%')
  }).join('\n  ')}
  ${text(22,176,'By bytes in public repositories, excluding forks','small')}`
for(const mobile of [false,true]){
  const [w,h,position,divider] = mobile ? [424,403,'translate(0 188) scale(1.16)','M0 188h424'] : [790,192,'translate(424 0)','M424 0v192']
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <title>GitHub activity through ${end} and most used languages</title>
  <style>
    text {font: 500 14px 'Segoe UI',Arial,sans-serif; fill:#394451}
    .heading {font-weight:700; font-size:20px; fill:#7957d5}
    .number {font-weight:700}
    .count,.center {text-anchor:middle}
    .count {font-size:26px; font-weight:bold; fill:#7957d5}
    .small,.center {font-size:12px; fill:#626e7d}
  </style>
  <rect width="100%" height="100%" fill="#fff" stroke="#c8d0da" stroke-width="2"/>
  <path d="${divider}" stroke="#c8d0da"/>
${left}
  <g transform="${position}">${right}</g>
</svg>\n`
  writeFileSync('assets/stats'+(mobile?'-mobile':'')+'.svg',svg)
}
console.log(end, contributions, active, languages)
