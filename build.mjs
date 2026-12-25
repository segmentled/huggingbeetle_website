import {cpSync, mkdirSync, writeFileSync} from 'node:fs'

const font = 'node_modules/@fontsource-variable/manrope/'
mkdirSync('dist', {recursive:true})
cpSync('assets', 'dist/assets', {recursive:true})
cpSync(font+'files/manrope-latin-wght-normal.woff2','dist/assets/manrope.woff2')
cpSync(font+'LICENSE','dist/assets/manrope-license.txt')
writeFileSync('dist/.nojekyll','')

const apps = [{
  name:'Haruvi Music', art:'diary.svg',
  summary:['A private diary for Android. Write about your day and revisit it on the calendar.',
    '하루를 기록하고 달력에서 지난 일기를 다시 읽을 수 있는 Android용 개인 일기 앱입니다.'],
  features:[
    ['Write, edit and delete entries','일기 작성·수정·삭제'],
    ['Lock your diary with a PIN','PIN으로 일기 잠금'],
    ['Store encrypted entries on your device','기기에 일기를 암호화해 저장'],
    ['Browse entries by date on a calendar','달력에서 날짜별 기록 확인'],
    ['Create and restore encrypted backups','암호화 백업 및 복원']
  ]
}]
const arrow = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const slugs = ['index','about','apps','contact','privacy']
const domain = 'https://huggingbeetle.com/'
for(const lang of ['en','ko']){
  const ko = lang==='ko'
  const t = (en,kr)=>ko?kr:en
  const root = ko?'../':''
  const dir = ko?'ko/':''
  mkdirSync('dist/'+dir,{recursive:true})
  const names = t(['Home','About','Apps','Contact','Privacy Policy'],['홈','소개','앱','문의','개인정보처리방침'])
  const intro=t('Hugging Beetle is an independent developer crafting small, thoughtful apps for everyday life.',
    'Hugging Beetle은 일상에 도움이 되는 작은 앱을 정성껏 만드는 독립 개발 브랜드입니다.')
  const brand = '<a class="brand" href="index.html"><img width="42" height="42" src="'+root+'assets/logo.svg" alt="">Hugging Beetle</a>'
  const link=(url,label,style='more')=>`<a class="${style}" href="${url}.html">${label} ${arrow}</a>`
  const art = `<div class="art" aria-hidden="true"><img src="${root}assets/logo-transparent.svg" alt=""></div>`
  function cards(detail){
    return apps.map(app=>`<article>
      <div><span class="status">${t('Coming Soon','출시 예정')}</span>
      <h2>${app.name}</h2><p>${t(...app.summary)}</p>
      ${detail?`<ul>${app.features.map(f=>'<li>'+t(...f)+'</li>').join('')}</ul>
      ${link('privacy',names[4]+t(' (draft)',' (초안)'))}`:link('apps',t('Learn more','자세히 보기'))}</div>
      <img alt="" src="${root}assets/${app.art}"></article>`).join('')
  }
  const pages=[
    `<section class="hero"><div>
      <h1 lang="en">Small apps.<br>Big <span>care.<svg viewBox="0 0 230 21" aria-hidden="true"><path fill="#FFD553" d="M3 13Q93 -9 221 8Q234 12 224 16Q111 8 8 21Q-3 21 3 13"/></svg></span></h1>
      <p>${intro}</p>${link('apps',t('Explore apps','앱 둘러보기'),'button')}
    </div>${art}</section>
    <section class="catalog"><div class="row"><h2>${t('Our apps','앱 소개')}</h2>${link('apps',t('View all apps','모든 앱 보기'))}</div>${cards(false)}</section>`,
    `<section class="hero inner"><div><h1>${t('About Hugging Beetle','Hugging Beetle 소개')}</h1><p>${intro}</p>
    <p>${t('A few quiet minutes before bed can be enough to keep a diary. Haruvi Music is designed for that moment, with a PIN to keep your writing private and a calendar to help you find it again.',
    '잠들기 전 잠깐의 시간에도 하루를 기록할 수 있도록 Haruvi Music을 만들고 있습니다. PIN으로 일기를 잠그고 달력에서 지난 기록을 찾아볼 수 있습니다.')}</p>
    <p>${t('Future apps will take on other everyday problems, one small task at a time.','앞으로도 일상에서 마주하는 작은 불편에 주목하며 다양한 분야의 앱을 선보일 계획입니다.')}</p>
    ${link('apps',names[2],'button')}</div>${art}</section>`,
    `<section class="inner"><h1>${t('Our apps','앱 소개')}</h1>${cards(true)}</section>`,
    `<section class="inner hero"><div><h1>${names[3]}</h1><h2>${t('Support email','고객지원 이메일')}</h2>
    <p>${t('The support address will appear here once confirmed.','공식 고객지원 이메일이 확정되면 이곳에 안내하겠습니다.')}</p>
    <p>TODO · ${t('Confirm and add the support email.','고객지원 이메일 확정 후 추가')}</p></div>${art}</section>`,
    `<section class="inner policy"><span class="status">${t('Draft · Under review','검토 중인 초안')}</span><h1>Haruvi Music<br>${names[4]}</h1>
    <p>${t('This draft is incomplete and is not in effect. The checks below must be completed against the Android release before publication.',
    '아직 효력이 없는 미완성 초안입니다. 공개 전에 아래 항목을 Android 출시 버전과 대조해야 합니다.')}</p>
    <h2>${t('Diary and backups','일기와 백업')}</h2>
    <p>${t('Haruvi Music supports PIN locking, encrypted local diary storage and encrypted backup and restore.',
    'Haruvi Music은 PIN 잠금, 암호화된 로컬 일기 저장, 암호화 백업 및 복원을 지원합니다.')}</p>
    <h2>${t('TODO · Verify before release','TODO · 출시 전 확인 사항')}</h2>
    <ul>${t([
      'Check how PINs and keys are handled, where backups go and what remains after deletion or uninstall.',
      'Review permissions, logs and network traffic for any data collected or shared, including through third-party services.',
      'Document applicable purposes, recipients, retention periods, transfers and deletion procedures.',
      'Confirm the operator, privacy contact, user rights process and effective date.'
    ],[
      'PIN과 키 처리 방식, 백업 위치, 삭제 및 앱 제거 후 남는 데이터 확인',
      '권한, 로그, 네트워크 통신 및 외부 서비스 연동을 검토해 수집·공유 여부와 항목 확인',
      '해당하는 처리 목적, 제공 대상, 보유 기간, 이전 및 파기 절차 명시',
      '처리 주체, 개인정보 문의처, 이용자 권리 행사 방법과 시행일 확정'
    ]).map(x=>'<li>'+x+'</li>').join('')}</ul>${link('contact',names[3])}</section>`
  ]
  const descriptions=[intro,intro,t(...apps[0].summary),t('Support information for Hugging Beetle apps.','Hugging Beetle 앱 고객지원 안내'),t('Draft privacy policy for Haruvi Music.','Haruvi Music 개인정보처리방침 초안')]
  pages.forEach((body,i)=>{
    const file=slugs[i]+'.html'
    const path=i?file:''
    const title=i?names[i]+(i===4?t(' (draft) · Haruvi Music',' (초안) · Haruvi Music'):'')+' | Hugging Beetle':'Hugging Beetle — Small apps. Big care.'
    const nav=ids=>ids.map(j=>`<a href="${slugs[j]}.html"${i===j?' aria-current="page"':''}>${names[j]}</a>`).join('')
    writeFileSync('dist/'+dir+file,`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${descriptions[i]}">
${i===4?'<meta name="robots" content="noindex">':''}
<link rel="canonical" href="${domain+dir+path}">
<link rel="alternate" hreflang="en" href="${domain+path}">
<link rel="alternate" hreflang="ko" href="${domain}ko/${path}">
<link rel="icon" type="image/svg+xml" href="${root}assets/favicon.svg">
<link rel="stylesheet" href="${root}assets/site.css"></head>
<body><a class="skip" href="#main">${t('Skip to content','본문 바로가기')}</a>
<header><div class="wrap row">${brand}<nav>${nav([0,1,2,3])}</nav>
<div class="langs"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="3.6" ry="8.5"/><path d="M2 10h16"/></svg>
<a lang="en" aria-label="English" href="${root+file}" ${ko?'':'aria-current="true"'}>EN</a>
<a lang="ko" aria-label="한국어" href="${root}ko/${file}" ${ko?'aria-current="true"':''}>KO</a></div></div></header>
<main id="main" class="wrap">${body}</main>
<footer><div class="wrap row">${brand}<div>${nav([1,2,4,3])}</div></div></footer></body></html>`)
  })
}
