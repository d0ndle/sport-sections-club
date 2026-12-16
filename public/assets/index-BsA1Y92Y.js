(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e){this.parent=e}addListeners(e){document.getElementById(`home-button`).addEventListener(`click`,e)}getHTML(){return`
                <header class="club-header">
                    <div class="container d-flex align-items-center justify-content-between">
                        <span class="club-header__title">Спортивные секции клуба</span>
                        <button id="home-button" class="btn club-btn club-btn--light" type="button">Домой</button>
                    </div>
                </header>
            `}render(e){let t=this.getHTML();this.parent.insertAdjacentHTML(`beforeend`,t),this.addListeners(e)}};function t(e=``){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var n=class{constructor(e){this.parent=e}addListeners(e){let t=this.parent.querySelector(`#sections-filter`),n=this.parent.querySelector(`#sections-coach-filter`),r=()=>e(t.value,n.value);t.addEventListener(`input`,r),n.addEventListener(`input`,r)}getHTML(e,n){return`
            <div class="row g-2">
                <div class="col-12 col-sm-6">
                    <label class="form-label" for="sections-filter">Вид спорта</label>
                    <input id="sections-filter" class="form-control club-filter" type="search"
                           placeholder="Футбол, хоккей…" value="${t(e)}">
                </div>
                <div class="col-12 col-sm-6">
                    <label class="form-label" for="sections-coach-filter">Тренер</label>
                    <input id="sections-coach-filter" class="form-control club-filter" type="search"
                           placeholder="Имя или фамилия" value="${t(n)}">
                </div>
            </div>`}render(e,t,n){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e,t)),this.addListeners(n)}},r=class{constructor(e){this.parent=e}addListeners(e,t,n){document.getElementById(`section-details-${e.id}`).addEventListener(`click`,t),document.getElementById(`section-remove-${e.id}`).addEventListener(`click`,n)}getHTML(e){return`
                <div class="card club-card">
                    <img class="card-img-top" src="${t(e.imageSrc||`images/club.svg`)}" alt="${t(e.sportName)}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title club-card__title">${t(e.sportName)}</h5>
                        <p class="card-text mb-1">Тренер: ${t(e.coachName)}</p>
                        <p class="card-text mb-3">Возраст: ${t(e.ageGroup)}</p>
                        <p class="club-card__price mt-auto">${t(e.monthlyPrice)} ₽ / мес.</p>
                        <div class="d-flex gap-2">
                            <button id="section-details-${e.id}" data-id="${e.id}"
                                    class="btn club-btn club-btn--red flex-grow-1" type="button">Подробнее</button>
                            <button id="section-remove-${e.id}" data-id="${e.id}"
                                    class="btn club-btn club-btn--grey" type="button">Удалить</button>
                        </div>
                    </div>
                </div>
            `}render(e,t,n){let r=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,r),this.addListeners(e,t,n)}},i=class{constructor(e){this.parent=e}getHTML(e){return`
                <div class="card club-details">
                    <div class="row g-0">
                        <div class="col-md-5">
                            <img src="${t(e.imageSrc||`images/club.svg`)}" class="img-fluid club-details__image" alt="${t(e.sportName)}">
                        </div>
                        <div class="col-md-7">
                            <div class="card-body">
                                <h2 class="club-details__title">${t(e.sportName)}</h2>
                                <p class="card-text">${t(e.description)}</p>
                                <ul class="list-unstyled club-details__facts">
                                    <li><b>Тренер:</b> ${t(e.coachName)}</li>
                                    <li><b>Возраст:</b> ${t(e.ageGroup)}</li>
                                    <li><b>Расписание:</b> ${t(e.schedule)}</li>
                                </ul>
                                <p class="club-card__price">${t(e.monthlyPrice)} ₽ / мес.</p>
                                <button id="section-edit" class="btn club-btn club-btn--blue" type="button">Редактировать</button>
                            </div>
                        </div>
                    </div>
                </div>
            `}render(e,t){let n=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,n),document.getElementById(`section-edit`).addEventListener(`click`,t)}};async function a(e,t,n){let r={method:e};n!==void 0&&(r.headers={"Content-Type":`application/json`},r.body=JSON.stringify(n));let i;try{i=await fetch(t,r)}catch{throw Error(`Нет соединения с сервером`)}if(i.status===204)return null;if(!i.ok){let e=await i.json().catch(()=>null);throw Error(e?.error||`Ошибка HTTP ${i.status}`)}return i.json()}var o={get:e=>a(`GET`,e),post:(e,t)=>a(`POST`,e,t),patch:(e,t)=>a(`PATCH`,e,t),delete:e=>a(`DELETE`,e)},s=`/sport-sections`,c={list(e=``){let t=new URL(s,location.origin);return e.trim()&&t.searchParams.set(`sportName`,e.trim()),t.toString()},byId(e){return`${s}/${encodeURIComponent(e)}`},create(){return s}},l=[[`sportName`,`Вид спорта`,`text`],[`coachName`,`Тренер`,`text`],[`ageGroup`,`Возрастная группа`,`text`],[`monthlyPrice`,`Стоимость в месяц, ₽`,`number`],[`schedule`,`Расписание`,`text`],[`description`,`Описание`,`textarea`],[`imageSrc`,`Путь к изображению`,`text`]],u=class{constructor(e,t=null){this.parent=e,this.id=t}getHTML(){return`
            <div id="section-form-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <h1 class="club-page-title">${this.id===null?`Добавление секции`:`Редактирование секции`}</h1>
                    <p id="form-error" class="club-error" role="alert"></p>
                    <form id="section-form" class="club-form"></form>
                </main>
            </div>`}renderFields(e={}){let n=this.parent.querySelector(`#section-form`);n.innerHTML=l.map(([n,r,i])=>{let a=t(e[n]??``);return`<div><label class="form-label" for="field-${n}">${r}</label>${i===`textarea`?`<textarea id="field-${n}" name="${n}" class="form-control" rows="4">${a}</textarea>`:`<input id="field-${n}" name="${n}" class="form-control" type="${i}" value="${a}">`}</div>`}).join(``);for(let e of[`sportName`,`coachName`,`ageGroup`,`monthlyPrice`])n.elements[e].required=!0;n.elements.monthlyPrice.min=`0.01`,n.elements.monthlyPrice.step=`0.01`,n.insertAdjacentHTML(`beforeend`,`<button type="submit" class="btn club-btn club-btn--blue">Сохранить</button>`),n.addEventListener(`submit`,e=>this.save(e))}async save(e){e.preventDefault();let t=e.currentTarget,n=this.parent.querySelector(`#form-error`),r=t.querySelector(`button`);if(r.disabled)return;let i=Object.fromEntries(new FormData(t));for(let e of Object.keys(i))i[e]=i[e].trim();if(!i.sportName||!i.coachName||!i.ageGroup)n.textContent=`Укажите вид спорта, тренера и возрастную группу`;else{i.monthlyPrice=Number(i.monthlyPrice),r.disabled=!0,n.textContent=``;try{this.id===null?await o.post(c.create(),i):await o.patch(c.byId(this.id),i),t.isConnected&&this.clickHome()}catch(e){n.textContent=e.message,r.disabled=!1}}}clickHome(){new f(this.parent).render()}async render(){this.parent.innerHTML=this.getHTML();let t=this.parent.firstElementChild;if(new e(document.getElementById(`club-header-root`)).render(this.clickHome.bind(this)),this.id===null)this.renderFields();else try{let e=await o.get(c.byId(this.id));this.parent.firstElementChild===t&&this.renderFields(e)}catch(e){t.querySelector(`#form-error`).textContent=e.message}}},d=class{constructor(e,t){this.parent=e,this.id=t}getHTML(){return`
            <div id="section-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <div id="section-details-root"><p class="text-muted">Загрузка секции...</p></div>
                </main>
            </div>`}clickHome(){new f(this.parent).render()}clickEdit(){new u(this.parent,this.id).render()}async render(){this.parent.innerHTML=this.getHTML();let t=this.parent.firstElementChild;new e(document.getElementById(`club-header-root`)).render(this.clickHome.bind(this));let n=t.querySelector(`#section-details-root`);try{let e=await o.get(c.byId(this.id));if(this.parent.firstElementChild!==t)return;n.innerHTML=``,new i(n).render(e,this.clickEdit.bind(this))}catch(e){n.classList.add(`club-error`),n.textContent=e.message}}},f=class{constructor(e){this.parent=e,this.filterText=``,this.coachFilter=``,this.requestNumber=0}get cardsRoot(){return document.getElementById(`sections-list`)}getHTML(){return`
            <div id="sections-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <h1 class="club-page-title">Запись в спортивные секции</h1>
                    <div class="d-flex gap-2 mb-4">
                        <div id="sections-filter-root" class="flex-grow-1"></div>
                        <button id="section-add" class="btn club-btn club-btn--blue" type="button">Добавить</button>
                    </div>
                    <p id="sections-error" class="club-error" role="alert"></p>
                    <div id="sections-list" class="club-cards"></div>
                </main>
            </div>`}clickHome(){this.filterText=``,this.coachFilter=``,this.render()}inputFilter(e,t){this.filterText=e,this.coachFilter=t,this.renderCards()}clickAdd(){new u(this.parent).render()}clickDetails(e){new d(this.parent,e.currentTarget.dataset.id).render()}async clickRemove(e){let t=e.currentTarget;t.disabled=!0;try{await o.delete(c.byId(t.dataset.id)),this.parent.firstElementChild===this.pageElement&&this.renderCards()}catch(e){t.disabled=!1,this.parent.firstElementChild===this.pageElement&&this.showError(e.message)}}showError(e){let t=this.parent.querySelector(`#sections-error`);t&&(t.textContent=e)}async renderCards(){let e=++this.requestNumber;this.cardsRoot.innerHTML=`<p class="text-muted">Загрузка секций...</p>`,this.showError(``);let t=()=>e===this.requestNumber&&this.parent.firstElementChild===this.pageElement;try{let e=await o.get(c.list(this.filterText));if(!t())return;this.cardsRoot.innerHTML=``;let n=this.coachFilter.trim().toLocaleLowerCase(`ru`),i=e.filter(e=>String(e.coachName??``).toLocaleLowerCase(`ru`).includes(n));if(i.length===0){this.cardsRoot.insertAdjacentHTML(`beforeend`,`<p class="text-muted">Секции не найдены</p>`);return}i.forEach(e=>{new r(this.cardsRoot).render(e,this.clickDetails.bind(this),this.clickRemove.bind(this))})}catch(e){if(!t())return;this.cardsRoot.innerHTML=``,this.showError(e.message)}}render(){this.parent.innerHTML=this.getHTML(),this.pageElement=this.parent.firstElementChild,new e(document.getElementById(`club-header-root`)).render(this.clickHome.bind(this)),new n(document.getElementById(`sections-filter-root`)).render(this.filterText,this.coachFilter,this.inputFilter.bind(this)),document.getElementById(`section-add`).addEventListener(`click`,this.clickAdd.bind(this)),this.renderCards()}};new f(document.getElementById(`root`)).render();